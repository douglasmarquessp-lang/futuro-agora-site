// Fase 5.2 — Inventário de imagens: candidatas pesquisadas para as capas com
// substituição recomendada ou licença não verificada. Nenhuma imagem real foi alterada.
// Uso: node docs/auditoria-seo/fase5-2/imagens.mjs
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const aqui = dirname(fileURLToPath(import.meta.url));
const base = JSON.parse(readFileSync(join(aqui, '..', 'fase5-1-consolidado', 'inventario-imagens-capas.json'), 'utf8'));

const BLOQ = 'Conferência da licença na página original bloqueada pela rede do ambiente de testes (proxy recusou commons.wikimedia.org, nasa.gov, esahubble.org, dvidshub.net, eurekalert.org e bancos de imagens). Evidência: resultado de pesquisa na web em 22/12/2026.';

// Candidatas localizadas por pesquisa. Licença registrada apenas quando aparece na evidência; sempre "a confirmar".
const candidatas = {
  1: { url: '(arquivo a localizar na categoria)', pagina: 'https://commons.wikimedia.org/wiki/Category:BMW_M4', autor: 'Alexander-93 (Wikimedia Commons), segundo reprodução de terceiros', licenca: 'CC BY-SA 4.0, segundo site de terceiros (vehiclesizes.com) — A CONFIRMAR no Commons', dimensoes: 'a confirmar', alt: 'BMW M4 cupê da geração G82 fotografado na rua', legenda: 'BMW M4 da geração atual (G82).', credito: 'Alexander-93/Wikimedia Commons (CC BY-SA 4.0), após confirmação', evidencia: 'Pesquisa indicou foto traseira do M4 G82 LCI creditada a Alexander-93 sob CC BY-SA 4.0. A versão vendida no Brasil (Competition) deve ser conferida na foto escolhida.' },
  36: { url: 'https://esahubble.org/images/heic2509a/', pagina: 'https://science.nasa.gov/asset/hubble/comet-3i-atlas/', autor: 'NASA, ESA, D. Jewitt (UCLA); processamento: J. DePasquale (STScI)', licenca: 'A CONFIRMAR na página do ESA/Hubble (o site do ESA/Hubble costuma publicar sob CC BY 4.0; não presumido aqui)', dimensoes: 'a confirmar (várias resoluções na página)', alt: 'Cometa interestelar 3I/ATLAS fotografado pelo Hubble, com cauda de poeira em forma de gota', legenda: 'O cometa 3I/ATLAS fotografado pelo telescópio Hubble em 21 de julho de 2025.', credito: 'NASA, ESA, D. Jewitt (UCLA); processamento: J. DePasquale (STScI)', evidencia: 'Página da NASA (07/08/2025) e heic2509a do ESA/Hubble com o crédito acima.' },
  41: { url: 'https://www.dvidshub.net/image/10021177', pagina: 'https://www.dvidshub.net/image/10021177', autor: 'Força Espacial dos EUA (Vandenberg); fotógrafo a confirmar', licenca: 'A CONFIRMAR: a imagem companheira 10021187 aparece marcada como domínio público na pesquisa; a 10021177 não', dimensoes: 'a confirmar', alt: 'Foguete Falcon 9 decola da base de Vandenberg com a missão USSF-481', legenda: 'Falcon 9 lança a missão de segurança nacional USSF-481 da base de Vandenberg, em 15 de outubro de 2026.', credito: 'U.S. Space Force (nome do fotógrafo conforme a página)', evidencia: 'DVIDS: lançamento USSF-481 em 15/10/2026, SLC-4E, Vandenberg.' },
  50: { url: 'https://photojournal.jpl.nasa.gov/catalog/PIA21839', pagina: 'https://www.jpl.nasa.gov/images/pia21839-voyager-in-deep-space-artist-concept/', autor: 'NASA/JPL-Caltech', licenca: 'A CONFIRMAR nas diretrizes de uso de imagens da NASA/JPL indicadas na página', dimensoes: '1280 × 720 (segundo a pesquisa)', alt: 'Ilustração de uma sonda Voyager no espaço profundo', legenda: 'Ilustração artística de uma das sondas Voyager.', credito: 'NASA/JPL-Caltech', evidencia: 'Catálogo do Photojournal: PIA21839, 1280×720, crédito NASA/JPL-Caltech (julho de 2017). Por ser ilustração, a legenda deve dizer "ilustração".' },
  66: { url: 'https://www.eurekalert.org/multimedia/1039521', pagina: 'https://www.eurekalert.org/multimedia/1039521', autor: 'Matthew Kapust/Sanford Underground Research Facility', licenca: 'A CONFIRMAR: a pesquisa indica que a página não lista restrições de uso; conferir os termos do EurekAlert e da SURF', dimensoes: 'a confirmar', alt: 'Câmara central do detector LUX-ZEPLIN em sala limpa antes de ser levada ao subsolo', legenda: 'Detector central do experimento LZ, montado na superfície antes da instalação no subsolo da mina em Dakota do Sul.', credito: 'Matthew Kapust/Sanford Underground Research Facility', evidencia: 'EurekAlert multimedia 1039521 com crédito Matthew Kapust/SURF.' },
};

// Encaminhamento para as demais capas (sem candidata concreta localizada).
const encaminhamento = {
  9: 'Não localizamos foto oficial da assinatura: a ordem de 02/06/2026 foi assinada sem cerimônia. Alternativa: retrato oficial ou foto de evento da Casa Branca (obras do governo federal dos EUA, licença a confirmar) com legenda que não sugira a assinatura.',
  25: 'Primeiro Diálogo Global sobre Governança da IA ocorreu em 6 e 7/07/2026 no Palexpo, em Genebra (UIT). Procurar foto no Flickr da UIT e conferir a licença do arquivo; licença não localizada na pesquisa.',
  34: 'Fotos da Fram2 são creditadas a "Fram2/SpaceX"; licença do Flickr da SpaceX não confirmada.',
  60: 'Não localizamos kit de imprensa da Vitestro; pedir imagem e termos à empresa pelo site.',
  8: 'Alternativa com licença declarada em espelho de terceiros: "Rechenzentrum Datacenter.jpg" (Oak Ridge National Laboratory via Flickr, CC BY 2.0) — confirmar no Commons.',
};

const lista = base.capas.filter((c) => c.classificacao !== 'Imagem ilustrativa sintética').map((c) => {
  const cand = candidatas[c.n];
  return {
    n: c.n, slug: c.slug, classificacao51: c.classificacao, capaAtual: c.capaAtual,
    situacao52: cand ? 'Candidata localizada — licença a confirmar' : encaminhamento[c.n] ? 'Pendente — encaminhamento registrado' : 'Pendente — conferência bloqueada pela rede',
    candidata: cand ?? null,
    proposta51: c.proposta, licenca51: c.licenca,
    encaminhamento: encaminhamento[c.n] ?? null,
    pendencia: BLOQ,
  };
});

const dir = join(aqui, 'imagens');
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, 'inventario-imagens-5-2.json'), JSON.stringify({ aviso: 'Nenhuma imagem real foi alterada. Nenhuma licença foi presumida: todas exigem conferência na página de origem antes do uso.', capas: lista }, null, 1) + '\n');

const cell = (t) => String(t ?? '').replace(/\|/g, '\\|').replace(/\n/g, ' ');
const cont = lista.reduce((m, x) => ({ ...m, [x.situacao52]: (m[x.situacao52] ?? 0) + 1 }), {});
writeFileSync(join(dir, 'inventario-imagens-5-2.md'), [
  '# Fase 5.2 — Inventário de imagens e licenças', '',
  'Escopo: as 64 capas classificadas na Fase 5.1 como "substituição recomendada" (25) ou "licença não verificada" (39). As 5 imagens sintéticas identificadas continuam com a legenda "Imagem ilustrativa gerada por IA". Nenhuma imagem real foi alterada.', '',
  `Situação: ${Object.entries(cont).map(([k, v]) => `${k}: ${v}`).join(' · ')}.`, '',
  '## Limitação desta fase', '', BLOQ, 'Por isso nenhuma licença está confirmada: os campos de licença trazem o que a evidência diz e a marca "A CONFIRMAR". Para as demais capas vale a proposta da Fase 5.1 (repetida na tabela).', '',
  '## Candidatas localizadas', '',
  ...lista.filter((x) => x.candidata).flatMap((x) => [
    `### ${x.n}. ${x.slug}`, '',
    `- URL: ${x.candidata.url}`, `- Página de origem: ${x.candidata.pagina}`, `- Autor: ${x.candidata.autor}`, `- Licença: ${x.candidata.licenca}`,
    `- Dimensões: ${x.candidata.dimensoes}`, `- Alt: ${x.candidata.alt}`, `- Legenda: ${x.candidata.legenda}`, `- Crédito: ${x.candidata.credito}`, `- Evidência: ${x.candidata.evidencia}`, '',
  ]),
  '## Todas as capas', '',
  '| # | Artigo | Classificação 5.1 | Situação 5.2 | Proposta / encaminhamento |', '|---|---|---|---|---|',
  ...lista.map((x) => `| ${x.n} | ${x.slug} | ${x.classificacao51} | ${x.situacao52} | ${cell(x.encaminhamento ?? x.proposta51)} |`), '',
  '## Hospedagem gratuita', '',
  '| Opção | Custo | Avaliação |', '|---|---|---|',
  '| Rota própria `/media/<sha256>` (tabela ArticleMedia, já existente no painel) | Sem custo adicional; ocupa armazenamento do Neon (capas WebP de 1200 px têm cerca de 100–250 KB; 69 capas ≈ 15 MB) | **Recomendada.** Já existe, serve com cache imutável de 1 ano, não depende de terceiros e mantém controle editorial. Enviar pelo painel após conferir a licença. |',
  '| Pasta `public/` do repositório | Sem custo; servida pela CDN da hospedagem | Boa alternativa para imagens fixas; exige commit e deploy para cada troca. |',
  '| Servir da origem (NASA, ESA etc.) | Sem custo | Só quando a origem permitir e for estável; risco de a URL mudar e de bloqueio de hotlink. |',
  '| Postimages (atual em 29 capas) | Gratuito | **Não recomendado**: sem garantia de permanência, sem metadados de licença e nomes de arquivo que sugerem origem sintética. |',
  '| Cloudflare R2 / Vercel Blob | Têm faixa gratuita, mas exigem conta e configuração | Desnecessário enquanto a rota própria atender; não contratado. |', '',
].join('\n'));
console.log(cont);
