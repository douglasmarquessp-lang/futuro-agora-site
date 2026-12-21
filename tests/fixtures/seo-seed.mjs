#!/usr/bin/env node
// Cria matérias sintéticas para o verificador SEO em um PostgreSQL descartável.
//   node tests/fixtures/seo-seed.mjs          cria os dados
//   node tests/fixtures/seo-seed.mjs --clean  remove os dados sintéticos
// Todos os registros usam o prefixo de slug "seo-audit-". Nenhum conteúdo é jornalístico real.
import assert from 'node:assert/strict';
import { PrismaClient } from '@prisma/client';
import { checkDisposableUrl } from './disposable-db.mjs';

checkDisposableUrl(process.env.DATABASE_URL, process.env.SEO_SEED_CONFIRM);

export const PREFIX = 'seo-audit-';
const hours = (value) => new Date(Date.now() - value * 3600 * 1000);
// As categorias reproduzem grafias encontradas no inventário de produção (emoji, espaços finais).
const paragraph = 'Texto sintético usado apenas para validar a renderização e os metadados do portal em ambiente isolado. ';
const longContent = `<p>${paragraph.repeat(30)}</p><h2>Seção</h2><p>${paragraph.repeat(20)}</p>`;

// Cada caso representa uma situação que a auditoria precisa detectar.
export const FIXTURES = [
  {
    slug: `${PREFIX}completo`, title: 'Matéria sintética completa sobre inteligência artificial',
    excerpt: 'Resumo sintético com extensão adequada para a listagem, para o RSS e para a descrição de busca.',
    metaDescription: 'Descrição sintética de busca com extensão suficiente para ser exibida pelo Google nos resultados de pesquisa.',
    category: '🤖Inteligência Artificial', imageUrl: '/android-chrome-512x512.png', content: longContent, publishedHoursAgo: 2,
    cms: { imageAlt: 'Ícone do portal', credit: 'Acervo sintético', tags: ['IA', 'Teste'] },
  },
  {
    slug: `${PREFIX}resumo-curto`, title: 'Matéria sintética com resumo curto', excerpt: 'Curto.', metaDescription: null,
    category: '💻Tecnologia ', content: '<p>Texto breve.</p>', publishedHoursAgo: 5,
  },
  {
    slug: `${PREFIX}titulo-duplicado`, title: 'Matéria sintética com resumo curto', excerpt: 'Resumo sintético de uma matéria cujo título repete outra matéria publicada no portal.',
    category: '💻 Tecnologia ', content: longContent, publishedHoursAgo: 6,
  },
  {
    slug: `${PREFIX}sem-data`, title: 'Matéria sintética do acervo sem data confirmada',
    excerpt: 'Resumo sintético de matéria antiga cuja primeira publicação não foi registrada pelo trigger.',
    category: 'Ciência', content: longContent, publishedHoursAgo: null, createdHoursAgo: 24 * 400,
  },
  {
    slug: `${PREFIX}antiga`, title: 'Matéria sintética publicada há três dias',
    excerpt: 'Resumo sintético de uma matéria fora da janela de 48 horas do sitemap de notícias do Google.',
    category: '🌌Ciência e Espaço ', content: longContent, publishedHoursAgo: 72,
  },
  {
    slug: `${PREFIX}rascunho`, title: 'Rascunho sintético que não deve ser público',
    excerpt: 'Resumo de rascunho.', category: '🎮Games', content: longContent, published: false,
  },
  {
    slug: `${PREFIX}slug-novo`, title: 'Matéria sintética com slug alterado',
    excerpt: 'Resumo sintético de matéria cujo endereço antigo deve redirecionar permanentemente para o novo.',
    category: '💡Inovação ', content: longContent, publishedHoursAgo: 30, oldSlug: `${PREFIX}slug-antigo`,
  },
  {
    slug: `${PREFIX}resumo-vazio`, title: 'IA', excerpt: '', metaDescription: '', category: 'Inteligência Artificial', content: '<p>Oi.</p>', publishedHoursAgo: 10,
  },
  // Fase 4: casos do acervo real (resumo vazio com descrição SEO, só com texto, capa com &amp;).
  {
    slug: `${PREFIX}resumo-vazio-com-seo`, title: 'Matéria sintética sem resumo, mas com descrição de busca',
    excerpt: '', metaDescription: 'Descrição sintética de busca escrita pelo autor, usada como resumo de reserva no RSS.',
    category: 'Inteligência Artificial', content: longContent, publishedHoursAgo: 14,
  },
  {
    slug: `${PREFIX}resumo-vazio-so-texto`, title: 'Matéria sintética sem resumo nem descrição de busca',
    excerpt: '', metaDescription: null, category: 'Inteligência Artificial', content: longContent, publishedHoursAgo: 15,
  },
  {
    slug: `${PREFIX}capa-amp`, title: 'Matéria sintética com capa gravada com entidade HTML na URL',
    excerpt: 'Resumo sintético de matéria cuja URL de capa foi gravada com entidade HTML no lugar do separador.',
    category: 'Inteligência Artificial', imageUrl: '/android-chrome-512x512.png?q=80&amp;w=800', content: longContent, publishedHoursAgo: 16,
  },
  {
    slug: `${PREFIX}capa-no-texto`, title: 'Matéria sintética cuja capa também aparece dentro do texto',
    excerpt: 'Resumo sintético de matéria antiga que repete a imagem de capa no primeiro bloco do conteúdo.',
    category: 'Inteligência Artificial', imageUrl: '/apple-touch-icon.png?v=1&amp;w=800',
    content: `<p><img src="/apple-touch-icon.png?v=1&amp;w=800" alt="Capa repetida"></p>${longContent}`, publishedHoursAgo: 17,
  },
  {
    slug: `${PREFIX}imagem-sem-alt`, title: 'Matéria sintética com imagem sem texto alternativo no corpo',
    excerpt: 'Resumo sintético de matéria com imagem incorporada ao conteúdo sem descrição alternativa.',
    category: '🇧🇷Brasil ', imageUrl: '/favicon-32x32.png', content: `${longContent}<img src="/apple-touch-icon.png">`, publishedHoursAgo: 12,
  },
  {
    slug: `${PREFIX}categoria-legada`, title: 'Matéria sintética com categoria fora da lista padronizada',
    excerpt: 'Resumo sintético de matéria antiga cuja categoria não corresponde a nenhuma categoria permanente.',
    category: 'Categoria Legada', content: longContent, publishedHoursAgo: 200,
  },
  ...Array.from({ length: 26 }, (_, index) => ({
    slug: `${PREFIX}paginacao-${String(index + 1).padStart(2, '0')}`, title: `Matéria sintética de paginação número ${index + 1}`,
    excerpt: `Resumo sintético número ${index + 1} usado para gerar páginas adicionais na listagem de tecnologia.`,
    category: '💻Tecnologia ', content: longContent, publishedHoursAgo: 100 + index,
  })),
];

const db = new PrismaClient();
try {
  // O banco não pode ser do Neon nem conter matérias que não sejam sintéticas.
  const [{ neon }] = await db.$queryRaw`SELECT current_setting('neon.tenant_id', true) AS neon`;
  assert.ok(!neon, 'Banco do Neon detectado. O script só roda em PostgreSQL local descartável.');
  const foreign = await db.article.count({ where: { NOT: { slug: { startsWith: PREFIX } } } });
  assert.equal(foreign, 0, `O banco contém ${foreign} matérias que não são sintéticas. Use um banco vazio.`);
  await db.article.deleteMany({ where: { slug: { startsWith: PREFIX } } });
  if (!process.argv.includes('--clean')) {
    for (const fixture of FIXTURES) {
      const { publishedHoursAgo, createdHoursAgo, cms, oldSlug, published = true, ...data } = fixture;
      const article = await db.article.create({
        data: { ...data, published, ...(createdHoursAgo ? { createdAt: hours(createdHoursAgo) } : publishedHoursAgo ? { createdAt: hours(publishedHoursAgo) } : {}) },
      });
      // O trigger registra a publicação no momento da criação. Ajustamos para o cenário simulado.
      await db.articlePublication.update({
        where: { articleId: article.id },
        data: { publishedAt: published && publishedHoursAgo !== null ? hours(publishedHoursAgo) : null },
      });
      if (cms) await db.articleCms.create({ data: { articleId: article.id, ...cms } });
      if (oldSlug) await db.articleSlugRedirect.create({ data: { slug: oldSlug, articleId: article.id } });
    }
    console.log(`${FIXTURES.length} matérias sintéticas criadas.`);
  } else {
    console.log('Matérias sintéticas removidas.');
  }
} finally {
  await db.$disconnect();
}
