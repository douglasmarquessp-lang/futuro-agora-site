import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { checkWeekdays, inconsistentWeekdays } from '../scripts/editorial-audit/weekday-check.mjs';

const FACTCHECK_DIR = 'docs/auditoria-seo/fase5-checagem';
const STATUSES = new Set(['confirmada', 'incorreta', 'desatualizada', 'nao-verificavel']);

test('detecta dia da semana incoerente na forma longa (casos reais da auditoria)', () => {
  // 23/06/2026 foi terça-feira; 29/06/2026 foi segunda-feira.
  const ref = '2026-06-30T12:00:00Z';
  const wrong = inconsistentWeekdays('Na segunda-feira, 23 de junho, a empresa anunciou...', ref);
  assert.equal(wrong.length, 1);
  assert.equal(wrong[0].data, '2026-06-23');
  assert.equal(wrong[0].diaCorreto, 'terça');

  const sunday = inconsistentWeekdays('O anúncio saiu no domingo, 29 de junho.', ref);
  assert.equal(sunday.length, 1);
  assert.equal(sunday[0].diaCorreto, 'segunda');
});

test('aceita datas coerentes, com ou sem ano explícito', () => {
  assert.deepEqual(inconsistentWeekdays('terça-feira, 4 de agosto', '2026-08-07'), []);
  assert.deepEqual(inconsistentWeekdays('quinta-feira, 16 de julho de 2026', '2026-12-01'), []);
  const all = checkWeekdays('na terça-feira, dia 4 de agosto', '2026-08-07');
  assert.equal(all.length, 1);
  assert.equal(all[0].coerente, true);
});

test('forma curta com dia, dia/mês e dia/mês/ano', () => {
  assert.deepEqual(inconsistentWeekdays('nesta quarta-feira (12/08)', '2026-08-15'), []);
  assert.deepEqual(inconsistentWeekdays('na última quinta-feira (10)', '2026-12-13'), []);
  assert.deepEqual(inconsistentWeekdays('sexta-feira (3/7/2026)', '2026-07-05'), []);
  const wrong = inconsistentWeekdays('nesta segunda-feira (12/08)', '2026-08-15');
  assert.equal(wrong.length, 1);
  assert.equal(wrong[0].diaCorreto, 'quarta');
});

test('dia citado no fim do mês anterior e virada de ano', () => {
  // Texto de 02/08 citando "domingo (28)" se refere a 28/06? Não: 28/07/2026 foi terça.
  const wrong = inconsistentWeekdays('no domingo (28)', '2026-08-02');
  assert.equal(wrong.length, 1);
  assert.equal(wrong[0].data, '2026-07-28');
  // "quarta-feira, 31 de dezembro" citado em janeiro de 2026 refere-se a 2025 (quarta).
  assert.deepEqual(inconsistentWeekdays('quarta-feira, 31 de dezembro', '2026-01-05'), []);
});

test('ignora datas inválidas, texto vazio e referência inválida', () => {
  assert.deepEqual(checkWeekdays('segunda-feira, 31 de junho', '2026-07-01'), []);
  assert.deepEqual(checkWeekdays('', '2026-07-01'), []);
  assert.deepEqual(checkWeekdays('segunda-feira, 1 de junho', 'data-invalida'), []);
  assert.deepEqual(checkWeekdays('sabado, 1 de agosto', '2026-08-03').map((r) => r.coerente), [true]);
  assert.deepEqual(checkWeekdays('terca-feira, 3 de marco', '2026-03-05').map((r) => r.coerente), [true]);
});

test('arquivos de checagem factual: estrutura, status válidos e fontes HTTPS', () => {
  const files = readdirSync(FACTCHECK_DIR).filter((f) => /^lote-\d{2}\.json$/.test(f)).sort();
  assert.ok(files.length >= 7, 'esperados 7 lotes');
  const slugs = new Set();
  for (const file of files) {
    const entries = JSON.parse(readFileSync(join(FACTCHECK_DIR, file), 'utf8'));
    assert.ok(Array.isArray(entries) && entries.length > 0 && entries.length <= 10, `${file}: até 10 artigos por lote`);
    for (const entry of entries) {
      assert.match(entry.slug, /^[a-z0-9-]+$/, `${file}: slug inválido`);
      assert.ok(!slugs.has(entry.slug), `slug repetido: ${entry.slug}`);
      slugs.add(entry.slug);
      assert.equal(typeof entry.correcao, 'string');
      assert.ok(entry.afirmacoes.length > 0, `${entry.slug}: sem afirmações`);
      for (const claim of entry.afirmacoes) {
        assert.ok(STATUSES.has(claim.status), `${entry.slug}: status ${claim.status}`);
        assert.ok(claim.afirmacao && claim.evidencia, `${entry.slug}: afirmação sem evidência`);
        for (const url of claim.fontes) {
          assert.match(url, /^https:\/\/[^\s]+$/, `${entry.slug}: fonte não HTTPS ${url}`);
        }
        if (claim.status === 'confirmada' || claim.status === 'incorreta') {
          // Afirmações classificadas como confirmadas/incorretas por fonte externa devem citá-la,
          // exceto erros internos de texto (gramática, crédito de hospedagem, incoerência).
          const internal = /crédito|crase|digitação|grafia|link interno|frase|abertura|título|legenda|generaliza|nome|calendário|-feira|domingo|sábado|incoerente/i
            .test(claim.afirmacao + claim.evidencia);
          assert.ok(claim.fontes.length > 0 || internal, `${entry.slug}: "${claim.afirmacao}" sem fonte`);
        }
      }
    }
  }
  assert.equal(slugs.size, 69, 'os 69 artigos publicados devem estar auditados');
});
