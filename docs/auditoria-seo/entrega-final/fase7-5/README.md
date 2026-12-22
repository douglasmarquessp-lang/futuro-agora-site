# Fase 7.5: capas verticais e imagem que não carregava na matéria (22/12/2026)

> Trabalho só na branch `melhorias/indexacao-seo` e no ambiente de homologação.
>
> Não foram alterados:
> - a `main`;
> - o banco de produção (nenhuma consulta nesta fase);
> - o DNS e a Vercel;
> - o FuturoAgora.com.br.
>
> **Nenhum deploy foi feito.** As correções estão agrupadas e aguardam sua autorização para um único deploy na homologação.

O artigo do teste manual (`openai-apresenta-gpt-ada-nova-ia-capaz-de-projetar-chips-e-desenvolver-jogos`) foi **preservado** no banco de homologação, publicado e com a capa original.

## 1. Diagnóstico

| Verificação | Resultado |
|---|---|
| URL gravada no banco de homologação | `/media/0b842ed6…` (enviada pelo painel). A imagem existe no banco: WebP 1210×1920, 240 kB, hash = id |
| Rota `/media` | Correta: 200, `Content-Type: image/webp`, cache imutável, `nosniff`. Na home a mesma imagem carregava |
| Página do artigo | A `<img>` da capa usava `socialImage()`, ou seja, o endereço **absoluto do domínio oficial**: `https://www.futuroagora.tech/media/0b842ed6…` |
| Esse endereço no domínio oficial | **404**. A imagem só existe no banco de homologação; o domínio oficial (Vercel) lê o banco de produção |
| Autenticação, CSP e cache da Netlify | Não eram a causa. A CSP não restringe imagens, e na homologação o login Basic vale para todo o site |
| Next.js Image | Não é usado; as capas são `<img>` simples |
| Espaço em branco | A moldura reservava 16:9 e, com a imagem quebrada, ficavam só o texto alternativo e a legenda. Com a imagem carregando, a reserva de 16:9 viraria um retrato de 1.100 px de altura no computador, causando salto de layout |
| Corte na home | O destaque é uma moldura 16:9 com `object-fit: cover` centralizado. Num retrato de 1210×1920, aparece só a faixa do meio, e o rosto, no topo, é cortado |

**Por que não aparecia na produção:** lá a imagem e o banco são os mesmos. Mas a página dependia do domínio oficial para mostrar a própria capa, o que quebra em qualquer outro ambiente: homologação, previews e o futuro `*.netlify.app` de testes.

## 2. Correções

| Correção | Arquivos |
|---|---|
| **Capa na página com endereço relativo** (`/media/…`). Cada ambiente mostra a imagem do próprio banco. Open Graph, Twitter, JSON-LD e RSS continuam absolutos no domínio oficial, como exigem os robôs. Valores antigos gravados com o domínio completo também passam a relativos | `src/lib/site-seo.ts` (`imagemNaPagina`), artigo, home, miniaturas |
| **Dimensões reais das capas do painel**, lidas dos 32 primeiros bytes do WebP no banco, com cache permanente (o id é o hash do conteúdo). Sem migração de banco | `src/lib/imagem-forma.ts`, `src/lib/capa-dimensoes.ts` |
| **Capa dentro da matéria sempre inteira, na proporção original.** Com dimensões conhecidas, a moldura já nasce na proporção certa, sem salto de layout; a altura é limitada a `min(80vh, 760px)`, e o retrato fica centralizado. Capa externa: reserva 16:9, depois a imagem é contida inteira com a mesma altura máxima | `src/app/artigo/[slug]/page.tsx`, `globals.css` |
| **Destaque da home** (moldura 16:9 mantida): **vertical** aparece inteira sobre um fundo desfocado da própria imagem, escurecido para combinar com o degradê do destaque; **quadrada** preenche a moldura com o corte no terço superior; **horizontal** fica como antes | `src/components/imagem-adaptavel.tsx`, `src/app/page.tsx`, `globals.css` |
| **Miniaturas das listas** (86×64): vertical e quadrada cortadas pelo terço superior; horizontal centralizada como antes | `article-thumbnail.tsx`, `globals.css` |
| **Forma de capas externas:** detectada no navegador quando a imagem carrega. A moldura do destaque e das miniaturas tem tamanho fixo, então a troca de enquadramento não move o layout | `imagem-adaptavel.tsx` |
| **Open Graph e JSON-LD** ganham `og:image:width/height` e `width/height` no `ImageObject` quando as dimensões são conhecidas. A URL é a mesma imagem exibida | `src/app/artigo/[slug]/page.tsx` |

## 3. Testes

| Teste | Resultado |
|---|---|
| Unitários (`npm test`) | **95/95**: dimensões WebP com perdas, sem perdas e estendido (inclusive lidas só dos 32 primeiros bytes); formas; endereço relativo × absoluto; recusa de `javascript:` e de credenciais na URL |
| `test:capas` (novo): 3 formas × 2 origens (painel e URL externa, de outro servidor) × 2 telas (celular 390×844 e computador 1280×800) | **12/12 combinações**. Destaque com a forma certa, moldura 16:9 mantida; vertical inteira com fundo desfocado, sem perder o topo da imagem; matéria com a imagem inteira, `contain`, altura limitada, sem rolagem horizontal; **CLS 0,000** em todas; OG, Twitter e JSON-LD com a mesma imagem e as dimensões; miniaturas enquadradas |
| Artigo real do teste, em build de homologação local contra o banco de homologação (só leitura; contador bloqueado) | Destaque: `vertical`, imagem carregada, rosto visível. Matéria: `/media/0b842ed6…` carregada em 1210×1920, exibida em 334×530 (celular) e 403×640 (computador); `og:image:width` 1210 |
| `test:homologacao` no banco real de homologação | **16/16**. Limpeza: só o artigo e a imagem do próprio teste; o artigo do GPT-Ada foi preservado |
| Regressão | `tsc` ok; painel 13; legado 6; datas 6; correções 9; migração 5; ensaio 12; script de migração 4; SEO categorias 3, preview 2, editorial 6; `test:cache` 6 |

**Ajustes nos testes:**
- `seo-editorial` esperava a capa com endereço absoluto dentro de `<figure>`. Agora espera a capa relativa e confere o `og:image` absoluto separadamente.
- `correcoes-cache` usava uma categoria inexistente (`🤖IA`) e passava porque o título aparecia no letreiro do topo. Agora usa a categoria real e exige o título num título de matéria (`h1`, `h2` ou `h3`). O teste de capas trouxe essa falha à tona.

## 4. Capturas (depois da correção)

| Destaque (celular) | Matéria (computador) |
|---|---|
| ![destaque](capturas/real-destaque-celular.webp) | ![matéria](capturas/real-materia-computador.webp) |

Também estão em `capturas/`: `real-destaque-computador`, `real-materia-celular`, `destaque-externa-vertical-computador`, `materia-externa-vertical-celular`, `materia-painel-quadrada-celular` e `materia-painel-horizontal-celular`.

## 5. Limites conhecidos

- **Capa externa vertical dentro da matéria:** como o servidor não baixa imagens de outros sites, a moldura reserva 16:9 e pode crescer quando a imagem chega. No teste local, a imagem chegou antes da primeira pintura e o CLS foi 0. Em rede lenta pode haver um pequeno salto. Para capas verticais, prefira enviar pelo painel, que também converte para WebP.
- **Na homologação**, `og:image` aponta para o domínio oficial, onde a imagem de homologação não existe. É esperado: os metadados sempre usam o domínio oficial, e a homologação não é indexada nem compartilhada. Na produção, imagem e banco coincidem.

## 6. Próximo passo

Um único deploy na homologação, com o commit desta fase, depois da sua autorização.

Esse deploy também publica os cabeçalhos de segurança na resposta 401, que já estão no código desde a 7.4.

Conferência manual sugerida, depois do deploy, no artigo do GPT-Ada:
1. home no celular e no computador;
2. matéria no celular e no computador;
3. uma categoria (miniatura).

## 7. Deploy autorizado (22/12/2026)

| Item | Resultado |
|---|---|
| Deploy | `6b2aaaac74074af06bdb3c1e`, só no projeto `futuroagora-tech-homologacao`. Código do commit `7a60ba1`, com árvore limpa. Inclui `7cb2686`: cabeçalhos de segurança na resposta 401. Estado `ready`, build em 63 s, 15 créditos |
| Verificação de segredos da Netlify | 462 arquivos, 0 ocorrências |
| Privacidade | Login da equipe Netlify obrigatório (`requiresSSOTeamLogin: true`). Home, `/media/0b842ed6…`, matéria e `/admin` respondem 401 "Login Redirect" sem login. Nenhuma proteção foi desligada |
| Funções | Nenhuma resposta 5xx desde o deploy. As únicas requisições foram os 7 acessos sem login, barrados pela proteção (401) |
| Banco de homologação (só leitura) | 70 artigos, 0 artigos de teste. O artigo do GPT-Ada continua publicado com a capa `/media/0b842ed6…`. A mídia existe: 240.430 bytes, hash conferido |
| `/media` no ar | Sem login, a proteção barra o acesso antes da rota. O funcionamento com login fica para a sua conferência visual; depois dela, os registros de acesso mostram o status de cada `/media` |
