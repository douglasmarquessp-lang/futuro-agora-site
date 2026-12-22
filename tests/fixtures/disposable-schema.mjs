// Cria bancos descartáveis no PostgreSQL local com o esquema atual de produção ou com o esquema completo.
// Usa o psql do sistema. Recusa qualquer servidor fora do loopback e nomes que não indiquem uso descartável.
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { readdirSync } from 'node:fs';
import { join } from 'node:path';
import { checkDisposableUrl } from './disposable-db.mjs';

const ROOT = new URL('../../', import.meta.url).pathname;
const SQL_DIR = join(ROOT, 'prisma/sql');
/** SQL aditivos ainda não aplicados em produção, na ordem de implantação. */
export const NEW_MIGRATIONS = [
  '20261222_article_date_audit.sql',
  '20261223_article_editorial_review.sql',
  '20261224_article_correction_audit.sql',
  '20261225_article_correction_note.sql',
];
/** SQL já aplicados em produção (esquema atual). */
export const PRODUCTION_MIGRATIONS = readdirSync(SQL_DIR).filter((file) => file.endsWith('.sql') && !NEW_MIGRATIONS.includes(file)).sort();

/** URL de outro banco no mesmo servidor descartável. */
export function databaseUrl(baseUrl, name) {
  const url = new URL(baseUrl);
  url.pathname = `/${name}`;
  return url.href;
}

export function psql(url, args, { input } = {}) {
  const result = spawnSync('psql', ['-q', '-v', 'ON_ERROR_STOP=1', '-X', url, ...args], { encoding: 'utf8', input });
  if (result.status !== 0) throw new Error(`psql falhou: ${result.stderr || result.error?.message}`);
  return result.stdout;
}

/** Cria (ou recria) um banco descartável. schema: 'producao' (sem os SQL novos) ou 'completo'. */
export function createDisposableDatabase(baseUrl, name, { schema = 'producao', confirmation } = {}) {
  const url = databaseUrl(baseUrl, name);
  checkDisposableUrl(url, confirmation);
  assert.match(name, /^[a-z0-9_]+$/);
  const admin = databaseUrl(baseUrl, 'postgres');
  psql(admin, ['-c', `DROP DATABASE IF EXISTS ${name}`, '-c', `CREATE DATABASE ${name}`]);
  psql(url, ['-f', join(ROOT, 'tests/fixtures/production-base.sql')]);
  for (const file of PRODUCTION_MIGRATIONS) psql(url, ['-f', join(SQL_DIR, file)]);
  if (schema === 'completo') applyNewMigrations(url, confirmation);
  return url;
}

/**
 * Aplica os quatro SQL aditivos com o mesmo script da implantação (scripts/deploy/aplicar-migracoes.sh):
 * cada arquivo na própria transação (BEGIN/COMMIT do arquivo, sem "psql -1") e ON_ERROR_STOP=1.
 * Devolve a saída do script; lança erro com a saída de erro se ele falhar.
 */
export function applyNewMigrations(url, confirmation) {
  checkDisposableUrl(url, confirmation);
  const result = runMigrationScript(url);
  if (result.status !== 0) throw new Error(`aplicar-migracoes.sh falhou (${result.status}): ${result.stderr}`);
  return result;
}

export const MIGRATION_SCRIPT = join(ROOT, 'scripts/deploy/aplicar-migracoes.sh');

/** Executa o script de implantação sem lançar erro: { status, stdout, stderr }. */
export function runMigrationScript(url, env = {}) {
  const result = spawnSync('bash', [MIGRATION_SCRIPT], {
    encoding: 'utf8',
    env: { ...process.env, DATABASE_URL: url, MIGRACOES_CONFIRM: 'aplicar-migracoes-aditivas', ...env },
  });
  return result;
}

export function dropDisposableDatabase(baseUrl, name, confirmation) {
  checkDisposableUrl(databaseUrl(baseUrl, name), confirmation);
  psql(databaseUrl(baseUrl, 'postgres'), ['-c', `DROP DATABASE IF EXISTS ${name} WITH (FORCE)`]);
}
