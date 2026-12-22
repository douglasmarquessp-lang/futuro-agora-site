# 55. Apple corrige falha no processamento de imagens do iPhone relatada pela Meta

> Proposta para aprovação. Nenhum dado foi alterado no banco. Slug, categoria, autor e datas são preservados.

## Recomendação final

**corrigir** — A correção está no boletim da Apple, mas o texto descreve a falha como "zero-click" e explorável por spyware, o que o boletim não diz; o CVE citado diverge entre cópias do boletim.

## Diagnóstico editorial

- Título "podia liberar spyware" e resumo "sem que o usuário precisasse clicar em nada": o boletim não descreve a falha como zero-click nem como explorada.
- CVE-2026-65346 diverge entre cópias do boletim (pode ser do IOGPUFamily).
- Data da atualização (17/08/2026) e autoria da descoberta sem destaque.
- Crédito "divulgação/Apple / Postimages" e imagens com "Unsplash / CC0".

## Identificação

| Campo | Valor |
|---|---|
| Slug (preservado) | `apple-corrige-falha-imageio-iphone-spyware` |
| URL | /artigo/apple-corrige-falha-imageio-iphone-spyware |
| Categoria (sem alteração) | 💻Tecnologia |
| Datas editoriais | Sem alteração: a situação da data de publicação em produção (registrada ou desconhecida) é preservada e nada é inventado. A data de cadastro não é usada como data de publicação. |

## Comparativo: original × revisado

| Campo | Original (produção) | Proposto |
|---|---|---|
| Título | Apple corrige falha grave no iPhone que podia liberar spyware | Apple corrige falha no processamento de imagens do iPhone relatada pela Meta |
| Título SEO | _(vazio no banco)_ | iOS 26.6.1 corrige falha no ImageIO do iPhone: atualize (55 caracteres) |
| Resumo | A Apple lançou um conjunto de atualizações emergenciais de segurança para iPhone, iPad e Mac, corrigindo uma falha crítica no ImageIO — o framework interno de processamento de imagens. A vulnerabilidade podia permitir a instalação de spywares invisíveis de forma remota, sem que o usuário precisasse clicar em nada. | O iOS 26.6.1, de 17 de agosto de 2026, corrige uma falha no ImageIO, componente que processa imagens no iPhone, relatada por pesquisador da Meta. Uma imagem maliciosa podia permitir a execução de código. Não há exploração confirmada. |
| Meta description | A Apple lançou atualizações emergenciais para corrigir uma falha no ImageIO que podia permitir execução de código só ao processar uma imagem maliciosa. | O iOS 26.6.1, de 17/08/2026, corrige falha no ImageIO relatada pela Meta: uma imagem maliciosa podia executar código. Não há exploração confirmada. Atualize. (157 caracteres) |
| Tags | _(nenhuma)_ | Apple, iPhone, iOS, segurança, atualização |
| Estrutura | 1168 palavras; seções: Como a falha funciona, na prática \| O pacote de correções foi além do ImageIO \| Por que isso importa \| Limitações e o que ainda está em aberto \| O que vem a seguir | 189 palavras; seções: Qual é o risco \| O que fazer \| Por que importa |
| Imagens no corpo | 3; créditos: divulgação/Apple / Postimages \| Unsplash / CC0 \| Unsplash / CC0 | Nenhuma no corpo (a capa é tratada à parte) |
| Capa | https://images.unsplash.com/photo-1556656793-08538906a9f8?q=80&w=800 | Ver "Imagem de capa" |

## Correções e evidências

- Atualização, componente e autoria confirmados no boletim da Apple.
- Retirada a caracterização "zero-click" e a afirmação de que a falha "podia liberar spyware"; o risco é atribuído a analistas.
- CVE retirado até confirmação no boletim vigente (as cópias divergem entre 65346 e 65339).
- Retirada a seção sobre "outras correções do pacote" não conferida nesta revisão.
- Crédito com hospedagem e imagens com "Unsplash / CC0" retirados.

## Informações não verificadas

- Identificador CVE da falha no ImageIO (CVE-2026-65339 ou CVE-2026-65346; conferir no boletim).

## Fontes verificadas

| Fonte | Tipo | O que confirma |
|---|---|---|
| <https://support.apple.com/148282> | primária (Apple) | iOS 26.6.1; falha no ImageIO; execução de código por imagem maliciosa; crédito a Nik Tsytsarkin (Meta Red Team X). |
| <https://theregister.com/security/2026/08/18/apple-plugs-image-processing-hole-ripe-for-spyware-abuse/5289031> | imprensa especializada | Atualização de 17/08/2026; análise de potencial para spyware. |
| <https://www.bitdefender.com/en-us/blog/hotforsecurity/update-iphone-mac-image-flaw-spyware-potential> | empresa de segurança | Boletim não descreve a falha como zero-click nem explorada. |

## Nota pública de correção (exibida ao fim do artigo)

> Correção: a versão anterior descrevia a falha como explorável sem nenhuma ação do usuário e capaz de liberar spyware. O boletim da Apple não traz essas informações, e não há exploração confirmada. Ajustamos o título e o texto e incluímos o link para o boletim.

## Imagem de capa

| Campo | Valor |
|---|---|
| Classificação | **Licença não verificada** |
| Imagem atual | Foto do Unsplash (photo-1556656793-08538906a9f8) com w=800, iPhone genérico. |
| Proposta | Manter a foto com 1200 px ou mais e crédito do fotógrafo. |
| Licença e autorização | Licença Unsplash (uso gratuito, inclusive comercial; não é CC0 nem domínio público). NÃO VERIFICADA: o Unsplash está inacessível nesta sessão; conferir autor e largura na página da foto. |
| Largura mínima | 1200 px, sem ampliação artificial |
| Texto alternativo | iPhone sobre uma mesa com a tela acesa |
| Legenda | O iOS 26.6.1 corrige uma falha no processamento de imagens. |
| Crédito | Foto: [nome do fotógrafo]/Unsplash (conferir na página da foto) |
| Observação | Conferir o conteúdo da foto e ajustar o alt. |

Os campos de imagem não entram no plano: só serão aplicados depois que a origem e a licença forem conferidas e aprovadas.

## Links internos sugeridos

- [as novas proteções do Android 17](/artigo/android-12-novas-armas-golpes-roubo-celular-pix)
- [o lançamento do Pixel 11](/artigo/google-lanca-pixel-11-tensor-g6-gemini)
- [os óculos inteligentes da Meta](/artigo/meta-lanca-oculos-inteligentes)

## Texto integral revisado (189 palavras)

```html
<p>A Apple lançou em 17 de agosto de 2026 o iOS 26.6.1, que corrige uma falha no ImageIO, componente do sistema responsável por processar imagens. Segundo o <a href="https://support.apple.com/148282" rel="noopener noreferrer">boletim de segurança da Apple</a>, o processamento de uma imagem maliciosa podia levar à execução de código. A falha foi relatada por Nik Tsytsarkin, do Meta Red Team X.</p>
<h2>Qual é o risco</h2>
<p>Falhas em componentes que processam imagens são valorizadas por desenvolvedores de spyware, porque imagens chegam aos aparelhos por mensagens, sites e e-mails. No caso desta falha, porém, a Apple não informou exploração ativa nem a descreveu como "zero-click", em que a vítima não precisa fazer nada. A possibilidade de uso por spyware é uma análise de especialistas, como a do <a href="https://theregister.com/security/2026/08/18/apple-plugs-image-processing-hole-ripe-for-spyware-abuse/5289031" rel="noopener noreferrer">The Register</a> e da <a href="https://www.bitdefender.com/en-us/blog/hotforsecurity/update-iphone-mac-image-flaw-spyware-potential" rel="noopener noreferrer">Bitdefender</a>, e não um ataque confirmado.</p>
<h2>O que fazer</h2>
<p>A recomendação é instalar a atualização em Ajustes, Geral, Atualização de Software. Computadores Mac recebem correções equivalentes por meio de atualizações do macOS.</p>
<h2>Por que importa</h2>
<p>Manter o sistema atualizado continua sendo a forma mais eficaz de proteção contra falhas desse tipo, que costumam ser exploradas depois que os detalhes técnicos se tornam públicos.</p>
```
