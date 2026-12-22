// Testa os comandos exatos da implantação das migrações (scripts/deploy/aplicar-migracoes.sh) em banco descartável:
// confirmação obrigatória, recusa de banco remoto sem autorização, uma transação por arquivo sem "psql -1",
// interrupção no primeiro erro (ON_ERROR_STOP=1) com reversão do arquivo inteiro, retomada segura e dados intactos.
// Uso: DATABASE_URL=postgresql://postgres@127.0.0.1:55432/migscript_e2e SEO_SEED_CONFIRM=banco-descartavel node tests/deploy-migrations.e2e.mjs
import assert from 'node:assert/strict';
import { randomUUID } from 'node:crypto';
import { checkDisposableUrl } from './fixtures/disposable-db.mjs';
import { createDisposableDatabase, dropDisposableDatabase, psql, runMigrationScript } from './fixtures/disposable-schema.mjs';

const confirmation = process.env.SEO_SEED_CONFIRM;
checkDisposableUrl(process.env.DATABASE_URL, confirmation);
const nome = `migscript_e2e_${randomUUID().slice(0, 8)}`;
const url = createDisposableDatabase(process.env.DATABASE_URL, nome, { schema: 'producao', confirmation });
const TABELAS = ['ArticleDateAudit', 'ArticleEditorialReview', 'ArticleCorrectionAudit', 'ArticleCorrectionNote'];
const existentes = () => TABELAS.filter((t) => psql(url, ['-At', '-c', `SELECT to_regclass('public."${t}"') IS NOT NULL`]).trim() === 't');
const dados = () => psql(url, ['-At', '-c', `SELECT md5(string_agg(row_to_json(a)::text, '|' ORDER BY id)) FROM "Article" a`]).trim();

try {
  psql(url, ['-c', `INSERT INTO "Article" (id, slug, title, excerpt, content, category, "updatedAt") VALUES
    ('a1','artigo-um','Um','Resumo','<p>texto</p>','🎮Games', now()), ('a2','artigo-dois','Dois','Resumo','<p>texto</p>','💻Tecnologia', now())`]);
  const antes = dados();

  // 1. Sem confirmação: nada é gravado.
  let r = runMigrationScript(url, { MIGRACOES_CONFIRM: '' });
  assert.equal(r.status, 2);
  assert.deepEqual(existentes(), []);
  // 2. Banco fora do loopback sem autorização expressa: recusado antes de conectar.
  r = runMigrationScript('postgresql://usuario@banco.exemplo.invalid/producao', { MIGRACOES_TARGET: '' });
  assert.equal(r.status, 2);
  assert.match(r.stderr, /fora do loopback/);
  console.log('OK confirmação obrigatória e recusa de banco remoto sem autorização');

  // 3. Erro no terceiro arquivo: os dois primeiros ficam, o terceiro é revertido por inteiro e o quarto não roda.
  psql(url, ['-c', 'CREATE FUNCTION guard_article_correction_audit() RETURNS int LANGUAGE sql AS $$ SELECT 1 $$']);
  r = runMigrationScript(url);
  assert.notEqual(r.status, 0);
  assert.match(r.stderr, /already exists/);
  assert.deepEqual(existentes(), ['ArticleDateAudit', 'ArticleEditorialReview']);
  assert.doesNotMatch(r.stdout, /20261225/);
  assert.doesNotMatch(r.stderr, /already a transaction in progress|no transaction in progress/);
  console.log('OK ON_ERROR_STOP=1: erro interrompe a sequência e o arquivo com erro é revertido sem aplicação parcial');

  // 4. Retomada: pula o que já existe e aplica o restante, sem avisos de transação.
  psql(url, ['-c', 'DROP FUNCTION guard_article_correction_audit()']);
  r = runMigrationScript(url);
  assert.equal(r.status, 0, r.stderr);
  assert.equal(r.stderr, '');
  assert.match(r.stdout, /20261222_article_date_audit\.sql: já aplicado/);
  assert.match(r.stdout, /\+ 20261224_article_correction_audit\.sql/);
  assert.deepEqual(existentes(), TABELAS);
  console.log('OK retomada segura: arquivos já aplicados são pulados, os demais aplicados sem avisos');

  // 5. Execução repetida não altera nada.
  r = runMigrationScript(url);
  assert.equal(r.status, 0);
  assert.equal((r.stdout.match(/já aplicado/g) ?? []).length, 4);
  assert.equal(dados(), antes);
  console.log('OK execução repetida é inócua e os artigos não mudam');
} finally {
  dropDisposableDatabase(process.env.DATABASE_URL, nome, confirmation);
}
