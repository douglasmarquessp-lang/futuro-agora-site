// Categorias permanentes do portal. Módulo sem dependências para rodar também nos testes do Node.
//
// As grafias equivalentes vêm do inventário de produção (consulta somente leitura de 21/12/2026):
// "🤖Inteligência Artificial", "Inteligência Artificial", "💻Tecnologia ", "💻 Tecnologia ",
// "🌌Ciência e Espaço", "🌌Ciência e Espaço ", "Ciência", "💡Inovação ", "🎮Games",
// "🇧🇷Brasil" e "🇧🇷Brasil ". A normalização remove emoji, acentos, pontuação e espaços extras.
// O banco não é alterado: a correspondência acontece na leitura.

export type Category = {
  slug: string;
  name: string;
  emoji: string;
  description: string;
  // Grafias adicionais, além do próprio nome, que correspondem a esta categoria.
  aliases: string[];
};

export const CATEGORIES: readonly Category[] = [
  {
    slug: 'inteligencia-artificial', name: 'Inteligência Artificial', emoji: '🤖', aliases: [],
    description: 'Notícias e explicações sobre inteligência artificial: modelos, ferramentas, empresas e os efeitos da IA no dia a dia.',
  },
  {
    slug: 'tecnologia', name: 'Tecnologia', emoji: '💻', aliases: [],
    description: 'Notícias de tecnologia explicadas de forma simples: dispositivos, internet, software e o que muda para quem usa.',
  },
  {
    // "Ciência" já era agrupada aqui pelo menu antigo (/?cat=Ciência incluía "Ciência e Espaço").
    slug: 'ciencia-e-espaco', name: 'Ciência e Espaço', emoji: '🌌', aliases: ['Ciência'],
    description: 'Descobertas científicas, astronomia e exploração espacial explicadas de forma clara para o leitor brasileiro.',
  },
  {
    slug: 'inovacao', name: 'Inovação', emoji: '💡', aliases: [],
    description: 'Inovações, startups e novas ideias que transformam negócios, serviços e a vida cotidiana.',
  },
  {
    slug: 'games', name: 'Games', emoji: '🎮', aliases: [],
    description: 'Notícias sobre games, consoles, lançamentos e a tecnologia por trás dos jogos.',
  },
  {
    slug: 'brasil', name: 'Brasil', emoji: '🇧🇷', aliases: [],
    description: 'Tecnologia, ciência e inteligência artificial no Brasil: empresas, pesquisas e políticas públicas nacionais.',
  },
];

export function normalizeCategory(value: string) {
  return value.normalize('NFKD').replace(/\p{M}/gu, '')
    .replace(/[^\p{L}\p{N}]+/gu, ' ').trim().toLocaleLowerCase('pt-BR');
}

const byKey = new Map(CATEGORIES.flatMap((category) =>
  [category.name, ...category.aliases].map((name) => [normalizeCategory(name), category] as const)));
const bySlug = new Map(CATEGORIES.map((category) => [category.slug, category]));

export function categoryBySlug(slug: string) {
  return bySlug.get(slug);
}

// Correspondência exata após normalização. Nunca por trecho de texto.
export function categoryForName(value: string) {
  return byKey.get(normalizeCategory(value));
}

export function categoryPath(slug: string, page = 1) {
  const path = `/categoria/${slug}`;
  return page > 1 ? `${path}?page=${page}` : path;
}

// Valor gravado para novas matérias, no formato predominante do acervo ("💻Tecnologia").
export function categoryValue(category: Category) {
  return `${category.emoji}${category.name}`;
}

export const CATEGORY_VALUES: readonly string[] = CATEGORIES.map(categoryValue);

// Agrupa valores brutos do banco por categoria permanente. Valores sem correspondência ficam de fora.
export function groupStoredCategories(values: readonly string[]) {
  const groups = new Map<string, string[]>();
  for (const value of values) {
    const category = categoryForName(value);
    if (category) groups.set(category.slug, [...(groups.get(category.slug) ?? []), value]);
  }
  return groups;
}
