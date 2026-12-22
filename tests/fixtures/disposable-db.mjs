import assert from 'node:assert/strict';

// Barreiras contra execução em produção. Todas precisam passar antes de qualquer escrita.
export function checkDisposableUrl(value, confirmation) {
  const database = new URL(value ?? 'postgresql://invalid');
  assert.ok(['postgres:', 'postgresql:'].includes(database.protocol) && ['127.0.0.1', 'localhost', '[::1]'].includes(database.hostname),
    'Use DATABASE_URL de um PostgreSQL descartável no loopback.');
  assert.ok(![...database.searchParams.keys()].some((key) => ['host', 'hostaddr', 'service'].includes(key.toLowerCase())),
    'Use o endereço do banco descartável diretamente na URL.');
  const name = decodeURIComponent(database.pathname.slice(1));
  assert.match(name, /(?:^|[_-])(?:e2e|test|teste|seo|tmp|descartavel)(?:$|[_-])/i,
    'O nome do banco precisa indicar uso descartável (por exemplo seo_e2e).');
  assert.equal(confirmation, 'banco-descartavel', 'Defina SEO_SEED_CONFIRM=banco-descartavel para confirmar o banco de teste.');
  return name;
}

