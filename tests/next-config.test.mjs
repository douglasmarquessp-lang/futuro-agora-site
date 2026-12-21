import assert from 'node:assert/strict';
import { test } from 'node:test';
import nextConfig, { INDEXABLE_HOSTS } from '../next.config.mjs';

// Mesma semântica do Next: host sem porta, expressão ancorada.
const matches = (host) => new RegExp(`^${INDEXABLE_HOSTS}$`).test(host.split(':', 1)[0].toLowerCase());

test('somente o domínio oficial e o loopback são indexáveis', () => {
  for (const host of ['www.futuroagora.tech', 'futuroagora.tech', 'localhost:3000', '127.0.0.1:3100']) assert.ok(matches(host), host);
  for (const host of ['futuro-agora.vercel.app', 'preview.futuroagora.tech', 'futuroagora.tech.exemplo.com', 'xfuturoagora.tech', 'wwwXfuturoagora.tech']) {
    assert.ok(!matches(host), host);
  }
});

test('a regra de preview é a última e nenhuma regra posterior redefine X-Robots-Tag', async () => {
  const rules = await nextConfig.headers();
  const robotsRules = rules.filter((rule) => rule.headers.some(({ key }) => key.toLowerCase() === 'x-robots-tag'));
  const last = rules.at(-1);
  assert.deepEqual(last.missing, [{ type: 'host', value: INDEXABLE_HOSTS }]);
  assert.equal(last.source, '/:path*');
  assert.deepEqual(last.headers, [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }]);
  // Regras mais brandas (pesquisa com follow) só valem no domínio oficial.
  for (const rule of robotsRules.filter((rule) => rule.headers.some(({ value }) => !/nofollow/.test(value)))) {
    assert.deepEqual(rule.has, [{ type: 'host', value: INDEXABLE_HOSTS }], rule.source);
  }
});
