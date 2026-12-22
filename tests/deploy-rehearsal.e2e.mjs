// Ensaio de implantação em banco descartável (Fase 6). Nada aqui toca produção.
// 1. Réplica local com o esquema atual de produção e os 69 artigos (metadados lidos por SELECT; textos sintéticos);
// 2. backup lógico (pg_dump) e restauração conferida; 3. os planos reais da Fase 5.2 são recusados (estado diferente);
// 4. migrações aditivas sem alterar nenhum hash; 5. planos de ensaio (mesmas alterações, hash do banco de ensaio);
// 6. lote piloto, conferência e reversão; 7. os sete lotes; 8. nenhuma alteração indevida; 9. recuperação pelo backup.
// Uso: DATABASE_URL=postgresql://postgres@127.0.0.1:55432/ensaio_e2e SEO_SEED_CONFIRM=banco-descartavel node tests/deploy-rehearsal.e2e.mjs
// Com ENSAIO_MANTER=1, mantém os bancos ensaio_e2e_<sufixo>_migrado (antes dos lotes) e ensaio_e2e_<sufixo> (depois) para testes HTTP.
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { randomUUID } from 'node:crypto';
import { mkdtemp, readFile, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { PrismaClient } from '@prisma/client';
import { checkDisposableUrl } from './fixtures/disposable-db.mjs';
import { applyNewMigrations, createDisposableDatabase, databaseUrl, dropDisposableDatabase, psql } from './fixtures/disposable-schema.mjs';
import {
  applyPlan, buildReport, readingTime, rollbackPlan, STATE_HASH_SQL, STATE_HASH_SQL_LEGADO, validatePlan, writeBackupFile,
} from '../scripts/editorial-corrections/apply.mjs';

const ROOT = new URL('../', import.meta.url).pathname;
const AUD = join(ROOT, 'docs/auditoria-seo');
const LOTES = ['01', '02', '03', '04', '05', '06', '07'];
const confirmation = process.env.SEO_SEED_CONFIRM;
checkDisposableUrl(process.env.DATABASE_URL, confirmation);
const sufixo = randomUUID().slice(0, 8);
const nome = `ensaio_e2e_${sufixo}`;
const nomes = [nome, `${nome}_restaurado`, `${nome}_recuperado`, `${nome}_migrado`];
const json = async (path) => JSON.parse(await readFile(join(AUD, path), 'utf8'));
const run = (cmd, args) => {
  const r = spawnSync(cmd, args, { encoding: 'utf8' });
  if (r.status !== 0) throw new Error(`${cmd} falhou: ${r.stderr}`);
  return r.stdout;
};
const resultado = [];
const ok = (texto) => { resultado.push(texto); console.log(`OK ${texto}`); };

const url = createDisposableDatabase(process.env.DATABASE_URL, nome, { schema: 'producao', confirmation });
const db = new PrismaClient({ datasources: { db: { url } } });
const dir = await mkdtemp(join(tmpdir(), 'ensaio-'));
const hashes = async (sql, client = db) => new Map((await client.$queryRawUnsafe(sql)).map((row) => [row.slug, row.hash]));
// Campos que nenhuma correção pode alterar.
const PROTEGIDOS = `SELECT a.slug, a.id, a.category, a."authorName", a."createdAt", a.published, a.views, a.shares, a."imageUrl",
  a."isFeatured", a."isTrending", p."publishedAt" FROM "Article" a LEFT JOIN "ArticlePublication" p ON p."articleId" = a.id ORDER BY a.slug`;
const protegidos = async (client = db) => JSON.stringify(await client.$queryRawUnsafe(PROTEGIDOS));

try {
  // 1. Réplica: metadados de produção (SELECT de 21 e 22/12/2026) e texto sintético com o mesmo número de palavras.
  const datas = (await json('fase3-producao-datas.json')).artigos;
  const originais = Object.assign({}, ...await Promise.all(LOTES.map((l) => json(`fase5-1-lote-${l}/originais.json`))));
  const categorias = new Map((await json('fase5-1-producao-antes.json')).artigos.map((row) => [row[1], row[3]]));
  assert.equal(datas.length, 69);
  for (const [i, art] of datas.entries()) {
    const o = originais[art.slug];
    assert.ok(o, `original de ${art.slug}`);
    const palavras = Math.max(o.palavras, 50);
    const criado = await db.article.create({ data: {
      id: `ensaio-${String(i + 1).padStart(2, '0')}`, slug: art.slug, title: o.title, excerpt: o.excerpt, metaDescription: o.metaDescription || null,
      content: `<p>${`texto original sintético de ${art.slug} `.repeat(Math.ceil(palavras / 6))}</p>`, category: categorias.get(art.slug) ?? o.categoria,
      emoji: '⚡', imageUrl: o.imageUrl, authorName: 'Douglas Marques', published: art.published, views: 1000 + i * 37, shares: i,
      readTime: readingTime(`<p>${'x '.repeat(palavras)}</p>`), createdAt: new Date(art.createdAt), updatedAt: new Date(art.updatedAt),
    } });
    if (art.editedAt) await db.articleEditorialEdit.create({ data: { articleId: criado.id, editedAt: new Date(art.editedAt) } });
  }
  // Acervo antigo: só as datas de publicação comprovadas (as demais continuam desconhecidas).
  await db.articlePublication.deleteMany({});
  for (const art of datas.filter((a) => a.publishedAt)) {
    const { id } = await db.article.findUnique({ where: { slug: art.slug }, select: { id: true } });
    await db.articlePublication.create({ data: { articleId: id, publishedAt: new Date(art.publishedAt) } });
  }
  assert.equal(await db.articlePublication.count(), datas.filter((a) => a.publishedAt).length);
  ok(`réplica com 69 artigos; só as ${datas.filter((a) => a.publishedAt).length} datas de publicação gravadas em produção foram copiadas, sem inventar as demais`);
  const antesHash = await hashes(STATE_HASH_SQL_LEGADO);
  const antesProtegidos = await protegidos();

  // 2. Backup lógico e restauração conferida.
  const dump = join(dir, 'backup.dump');
  run('pg_dump', ['-Fc', '-f', dump, url]);
  const restaurado = databaseUrl(process.env.DATABASE_URL, nomes[1]);
  psql(databaseUrl(process.env.DATABASE_URL, 'postgres'), ['-c', `CREATE DATABASE ${nomes[1]}`]);
  run('pg_restore', ['--no-owner', '-d', restaurado, dump]);
  const dbR = new PrismaClient({ datasources: { db: { url: restaurado } } });
  assert.deepEqual(await hashes(STATE_HASH_SQL_LEGADO, dbR), antesHash);
  assert.equal(await protegidos(dbR), antesProtegidos);
  await dbR.$disconnect();
  ok('backup pg_dump restaurado em outro banco com os 69 hashes e campos protegidos idênticos');

  // 3. Os planos reais exigem o estado de produção: aqui o texto é sintético, então todos são recusados.
  const brutos = await Promise.all(LOTES.map((l) => json(`fase5-2/lote-${l}/lote-${l}.plano.json`)));
  const cobertos = brutos.flatMap((b) => b.entradas.map((e) => e.slug));
  assert.equal(cobertos.length, 69);
  assert.deepEqual(new Set(cobertos), new Set(datas.map((d) => d.slug)), 'os 7 planos cobrem exatamente os 69 artigos');
  let conflitos = 0;
  for (const bruto of brutos) {
    const rel = await buildReport(db, validatePlan(bruto));
    assert.equal(rel.totals.aplicar, 0);
    conflitos += rel.totals.conflitos;
  }
  assert.equal(conflitos, 69);
  ok('os 7 planos reais da Fase 5.2 cobrem exatamente os 69 artigos, são válidos e recusados por inteiro (69 conflitos) quando o estado do banco difere do lido em produção');

  // 4. Migrações aditivas: nenhum hash muda, nenhum dado muda.
  applyNewMigrations(url, confirmation);
  assert.deepEqual(await hashes(STATE_HASH_SQL), antesHash);
  assert.equal(await protegidos(), antesProtegidos);
  if (process.env.ENSAIO_MANTER) {
    const dumpMigrado = join(dir, 'migrado.dump');
    run('pg_dump', ['-Fc', '-f', dumpMigrado, url]);
    psql(databaseUrl(process.env.DATABASE_URL, 'postgres'), ['-c', `CREATE DATABASE ${nomes[3]}`]);
    run('pg_restore', ['--no-owner', '-d', databaseUrl(process.env.DATABASE_URL, nomes[3]), dumpMigrado]);
  }
  ok('4 migrações aditivas aplicadas sem alterar hashes nem campos protegidos');

  // 5. Planos de ensaio: as mesmas alterações, com o hash do banco de ensaio.
  const comHash = (bruto, mapa) => validatePlan({ ...bruto, lote: `${bruto.lote}-ensaio`,
    entradas: bruto.entradas.map((e) => ({ ...e, hashAntes: mapa.get(e.slug) })) });
  const ensaio = brutos.map((bruto) => comHash(bruto, antesHash));
  const relatorios = [];
  for (const plano of ensaio) {
    const rel = await buildReport(db, plano);
    assert.equal(rel.totals.conflitos, 0, `lote ${plano.batch}`);
    relatorios.push(rel);
  }
  ok(`dry-run dos 7 planos de ensaio: ${relatorios.reduce((t, r) => t + r.totals.aplicar, 0)} artigos a aplicar, 0 conflitos, nada gravado`);
  assert.deepEqual(await hashes(STATE_HASH_SQL), antesHash);

  // 6. Lote piloto (01): aplicação, conferência, reversão e reaplicação.
  const piloto = ensaio[0];
  const backupPiloto = join(dir, 'piloto.backup.json');
  await applyPlan(db, piloto, relatorios[0].hash, { onBackup: (b) => writeBackupFile(backupPiloto, b) });
  const conferir = async (plano) => {
    for (const e of plano.entries) {
      const a = await db.article.findUnique({ where: { slug: e.slug } });
      for (const campo of ['title', 'excerpt', 'metaDescription', 'content']) if (e.changes[campo] !== undefined) assert.equal(a[campo], e.changes[campo], `${e.slug}.${campo}`);
      assert.equal(a.readTime, readingTime(a.content), `${e.slug}: tempo de leitura recalculado`);
      const notas = await db.articleCorrectionNote.findMany({ where: { articleId: a.id } });
      assert.ok(notas.some((n) => n.note === e.note), `${e.slug}: nota pública`);
    }
  };
  await conferir(piloto);
  assert.equal(await protegidos(), antesProtegidos, 'piloto não altera campos protegidos');
  const depoisPiloto = await hashes(STATE_HASH_SQL);
  const slugsPiloto = new Set(piloto.entries.map((e) => e.slug));
  for (const [slug, hash] of antesHash) if (!slugsPiloto.has(slug)) assert.equal(depoisPiloto.get(slug), hash, `${slug} fora do piloto inalterado`);
  const auditoria = await db.articleCorrectionAudit.count();
  assert.ok(auditoria >= slugsPiloto.size);
  ok(`lote piloto aplicado: ${slugsPiloto.size} artigos com texto, metadados, nota pública, tempo de leitura e auditoria; demais 59 inalterados`);

  // Aplicar de novo o mesmo plano é recusado (estado mudou).
  await assert.rejects(applyPlan(db, piloto, relatorios[0].hash, { onBackup: () => {} }));
  ok('reaplicação do mesmo plano recusada');

  // Edição posterior no painel: a reversão é interrompida sem alterar nada e aponta o artigo para revisão manual.
  const editado = piloto.entries[0];
  const tituloAplicado = editado.changes.title;
  await db.article.update({ where: { slug: editado.slug }, data: { title: `${tituloAplicado} (editado no painel)` } });
  const antesDaTentativa = await hashes(STATE_HASH_SQL);
  await assert.rejects(rollbackPlan(db, JSON.parse(await readFile(backupPiloto, 'utf8'))), new RegExp(`Revisão manual necessária em: ${editado.slug}`));
  assert.deepEqual(await hashes(STATE_HASH_SQL), antesDaTentativa);
  await db.article.update({ where: { slug: editado.slug }, data: { title: tituloAplicado } });
  ok('reversão com artigo editado depois da aplicação: interrompida sem nenhuma alteração e artigo encaminhado para revisão manual');

  await rollbackPlan(db, JSON.parse(await readFile(backupPiloto, 'utf8')));
  const aposReversao = await hashes(STATE_HASH_SQL);
  for (const slug of slugsPiloto) {
    const a = await db.article.findUnique({ where: { slug } });
    const o = originais[slug];
    assert.equal(a.title, o.title);
    assert.equal(a.excerpt, o.excerpt);
    assert.equal(await db.articleCorrectionNote.count({ where: { articleId: a.id } }), 0, `${slug}: nota removida na reversão`);
  }
  for (const [slug, hash] of antesHash) if (!slugsPiloto.has(slug)) assert.equal(aposReversao.get(slug), hash);
  assert.equal(await protegidos(), antesProtegidos);
  ok('reversão do piloto devolveu título, resumo, texto e notas ao estado anterior; campos protegidos intactos');

  // 7. Os sete lotes (o piloto com novo dry-run, pois "Atualizado em" mudou na reversão).
  const backups = [];
  for (const bruto of brutos) {
    const p = comHash(bruto, await hashes(STATE_HASH_SQL));
    const rel = await buildReport(db, p);
    assert.equal(rel.totals.conflitos, 0);
    const arquivo = join(dir, `${p.batch}.backup.json`);
    await applyPlan(db, p, rel.hash, { onBackup: (b) => writeBackupFile(arquivo, b) });
    await conferir(p);
    backups.push(arquivo);
  }
  const finais = await hashes(STATE_HASH_SQL);
  assert.equal([...finais].filter(([slug, h]) => h !== antesHash.get(slug)).length, 69);
  ok('os 7 lotes aplicados: 69 artigos revisados, cada um com nota pública e tempo de leitura recalculado');

  // 8. Nenhuma alteração indevida.
  assert.equal(await protegidos(), antesProtegidos);
  assert.equal(await db.article.count(), 69);
  assert.equal(await db.article.count({ where: { published: false } }), datas.filter((a) => !a.published).length);
  assert.equal(await db.articlePublication.count(), datas.filter((a) => a.publishedAt).length);
  ok('slugs, IDs, autor, categorias, datas de criação e de publicação, publicação, visualizações, capas e destaques inalterados; nenhum artigo despublicado');

  // 9. Recuperação total pelo backup lógico feito antes de tudo.
  const recuperado = databaseUrl(process.env.DATABASE_URL, nomes[2]);
  psql(databaseUrl(process.env.DATABASE_URL, 'postgres'), ['-c', `CREATE DATABASE ${nomes[2]}`]);
  run('pg_restore', ['--no-owner', '-d', recuperado, dump]);
  const dbRec = new PrismaClient({ datasources: { db: { url: recuperado } } });
  assert.deepEqual(await hashes(STATE_HASH_SQL_LEGADO, dbRec), antesHash);
  await dbRec.$disconnect();
  ok('recuperação de desastre: o pg_dump anterior restaura o acervo exatamente como estava');

  await writeFile(join(dir, 'resultado.json'), JSON.stringify(resultado, null, 1));
  console.log(`Ensaio concluído (${resultado.length} verificações). Banco: ${nome}${process.env.ENSAIO_MANTER ? ' (mantido)' : ''}`);
} finally {
  await db.$disconnect();
  const manter = process.env.ENSAIO_MANTER ? [nome, nomes[3]] : [];
  for (const n of nomes) if (!manter.includes(n)) dropDisposableDatabase(process.env.DATABASE_URL, n, confirmation);
}
