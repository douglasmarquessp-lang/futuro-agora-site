# Fase 5.1 — Checklist de preparação para o Google AdSense (atualizado)

Substitui as seções de AdSense de `fase5-checklist-adsense-news-discover.md`. Fontes oficiais consultadas em 21/12/2026. **Nenhuma alteração foi feita na conta do AdSense nem em produção, e o site não foi enviado para avaliação.** Este checklist não garante aprovação: o Google decide sozinho, pode revisar qualquer página do site e muda as políticas sem aviso ([requisitos de qualificação](https://support.google.com/adsense/answer/9724?hl=en)).

Legenda: ✅ atendido nesta branch · ⚠️ depende de aprovação ou ação do responsável · ❌ pendente.

## 1. Requisitos e situação

| Requisito oficial | Situação |
|---|---|
| Conteúdo original, útil e suficiente; sites com pouco texto ou "em construção" são recusados ([motivos de recusa](https://support.google.com/adsense/answer/81904?hl=en)) | ⚠️ São 69 artigos. Lote 01 de correções pronto para aprovação; lotes 02–07 pendentes. |
| Respeito a direitos autorais ([Políticas para publishers](https://support.google.com/adsense/answer/10502938?hl=en)) | ⚠️ Lote 01 tem propostas de imagem com licença verificada; as demais capas seguem o inventário da Fase 5. |
| Política de privacidade informando que fornecedores terceiros, incluindo o Google, usam cookies para anúncios com base em visitas anteriores, e como desativar a personalização ([conteúdo obrigatório](https://support.google.com/adsense/answer/1348695?hl=en)) | ✅ Seção "Cookies publicitários e anúncios personalizados" em `/politica-de-privacidade`, com links para as configurações de anúncios do Google e www.aboutads.info. A Política de Cookies foi alinhada. |
| Divulgar que terceiros podem ler e gravar cookies ou usar web beacons e IPs em decorrência dos anúncios ([Políticas para publishers](https://support.google.com/adsense/answer/10502938?hl=en)) | ✅ Mesmo trecho da Política de Privacidade. |
| Consentimento no EEE, Reino Unido e Suíça por CMP certificada pelo Google e integrada ao TCF do IAB ([CMP](https://support.google.com/adsense/answer/7670013?hl=en), [mensagens de regulamentação europeia](https://support.google.com/adsense/answer/10961068?hl=en)) | ⚠️ Instruções na seção 2 para a mensagem do próprio AdSense, sem custo. Ativação depende do responsável. |
| ads.txt na raiz do domínio, uma linha por vendedor: `google.com, pub-…, DIRECT, f08c47fec0942fa0` ([FAQ do ads.txt](https://support.google.com/adsense/answer/9785052?hl=en)) | ✅ `public/ads.txt` preservado. O teste `tests/ads.test.mjs` valida o formato e confere se o ID bate com o script de anúncios (`pub-9706420346764793`). ⚠️ Confirme no painel do AdSense que esse é o ID da conta. |
| Anúncios e conteúdo pago não podem se confundir com conteúdo editorial | ✅ "Conteúdo patrocinado por …" acima do texto, com `rel="sponsored"`. O servidor bloqueia a publicação de conteúdo pago sem essa identificação. |
| Sem anúncios em páginas sem conteúdo editorial | ✅ O script só é carregado na home, nas listagens, nas categorias e nos artigos. Painel e institucionais não o carregam, o que é verificado em `test:admin` e `tests/ads.test.mjs`. |
| Transparência sobre quem mantém o site | ✅ Douglas Marques, pessoa física, é identificado como responsável legal e editorial em Sobre nós, Privacidade, LGPD e Termos, sem CPF nem endereço. |
| Ausência de selos ou alegações de parceria e aprovação do Google | ✅ Nenhum selo ou alegação no código, verificado em teste. O selo "Google News" já havia sido removido na Fase 4. |

## 2. Ativar a mensagem de consentimento do próprio AdSense

Faça isso só quando decidir ativá-la. Os nomes dos menus podem mudar, então confira a [ajuda oficial](https://support.google.com/adsense/answer/10961068?hl=en) antes.

1. No AdSense, abra **Privacidade e mensagens** ([sobre Privacidade e mensagens](https://support.google.com/adsense/answer/10924669?hl=en)) e escolha **Regulamentações europeias**.
2. Crie a mensagem para o site `futuroagora.tech`. Informe o idioma (português e, se quiser, inglês) e o link da Política de Privacidade: `https://www.futuroagora.tech/politica-de-privacidade`. Essa página não carrega scripts de anúncio, como a ajuda recomenda.
3. Em **Seus parceiros de publicidade**, mantenha a lista "comumente usados" ou escolha os parceiros, até 700 ([gerenciar parceiros](https://support.google.com/adsense/answer/10960670?hl=en)).
4. Mantenha as opções **Consentir**, **Não consentir** e **Gerenciar opções**. Os botões precisam ser uma escolha afirmativa clara.
5. Publique a mensagem. Ela é exibida pelo próprio script do AdSense, sem mudança de código no site.
6. Depois de ativar, me avise para acrescentar à Política de Privacidade e à de Cookies o parágrafo abaixo. Ele só pode entrar quando descrever uma prática real.

> Para visitantes do Espaço Econômico Europeu, do Reino Unido e da Suíça, o site exibe a mensagem de consentimento do Google AdSense. Você pode rever sua escolha a qualquer momento pelo link de privacidade exibido pela mensagem.

O Google informa que não valida se o aviso cumpre o GDPR. Em caso de dúvida, consulte um profissional de proteção de dados.

## 3. Antes de enviar o site para avaliação (só com sua autorização)

1. Aprovar e aplicar os lotes de correção 01–07 e as trocas de imagem.
2. Confirmar o ID do publisher no ads.txt.
3. Ativar a mensagem de consentimento europeia ou decidir não veicular anúncios nessas regiões.
4. Fazer o deploy da branch revisada.
5. Confirmar que `https://www.futuroagora.tech/ads.txt` responde 200 com o mesmo conteúdo (ver o [diagnóstico do ads.txt](https://support.google.com/adsense/troubleshooter/9556696?hl=en)).
