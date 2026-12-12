# Monetização e privacidade

## Integrações verificadas

- **AdSense.** O arquivo versionado tem uma entrada `DIRECT` para o mesmo publisher usado no script. O domínio público entregou o mesmo conteúdo com HTTP 200 e tipo `text/plain`. O status de reconhecimento do arquivo na conta depende do painel do AdSense.
- **MailerLite.** A página hospedada de inscrição respondeu HTTP 200. O formulário da home continua usando o mesmo destino, método e campo de e-mail, com aviso de finalidade e um link para a política. A inscrição, a entrega e o descadastro podem ser avaliados em uma lista de teste.
- **Contato.** O formulário do portal abre o aplicativo de e-mail. O WhatsApp é um canal externo. As políticas foram alinhadas a esses fluxos e à presença dos fornecedores.

## Estado do consentimento

O layout carrega o script do AdSense de forma assíncrona. O repositório não registra uma escolha de publicidade, não contém uma CMP própria e não comprova se uma mensagem foi publicada na conta do Google. A política deixou de tratar a navegação contínua como consentimento. As configurações do navegador e as preferências da Conta Google têm efeitos próprios e não substituem os controles de consentimento do portal.

Antes da implantação, confira **Privacidade e mensagens** no AdSense. Identifique a solução usada, os domínios e regiões cobertos e o modo de veiculação antes e depois da escolha. Nos locais para os quais o Google exige uma CMP certificada, use a mensagem do Google ou uma CMP certificada compatível com os produtos usados. Valide, com um perfil de navegador limpo e nas regiões aplicáveis, a primeira visita, aceitar, rejeitar e reabrir a escolha. Compare os cookies e requisições em cada cenário. Confira também se anúncios automáticos estão excluídos de páginas sem conteúdo editorial, como o login do painel.

## Pontos de LGPD a confirmar

- Identidade do controlador, responsável pelo atendimento dos titulares, procedimento de resposta e canal divulgado.
- Inventário de cookies e rastreadores, finalidades, prazos e base legal por tratamento. Confirme as configurações reais do Google, da hospedagem e do MailerLite.
- Retenção de mensagens, logs, cadastros e backups, fornecedores e eventuais transferências internacionais. Confirme como exclusão, cancelamento e revogação são atendidos.

[Guia de cookies da ANPD](https://www.gov.br/anpd/pt-br/documentos-e-publicacoes/guia-orientativo-cookies-e-protecao-de-dados-pessoais.pdf) · [Requisitos de CMP do AdSense](https://support.google.com/adsense/answer/13554116?hl=pt-BR) · [Introdução ao ads.txt](https://support.google.com/adsense/answer/7532444?hl=pt-BR)
