# Segurança do painel administrativo

O painel usa a senha de `ADMIN_PASSWORD` e uma chave de assinatura independente em `ADMIN_SESSION_SECRET`. Gere um valor aleatório de pelo menos 32 bytes para a chave e configure ambos como segredos no ambiente correspondente. Use credenciais diferentes em desenvolvimento, Preview e produção. Trocar a senha ou a chave invalida os tokens emitidos anteriormente. Como a versão antiga guardava a senha no cookie, troque também a senha administrativa na implantação.

A sessão tem validade de duas horas e é revogada no banco ao sair do painel. O limite de login aceita até 10 tentativas por origem e 120 no total, em janelas de 15 minutos. Na Vercel a origem vem do IP informado pela plataforma. Em outros ambientes, ou quando o IP fornecido é inválido, a aplicação usa um limite compartilhado. Toda tentativa válida em formato consome a cota antes da verificação da senha.

Depois de um login correto, o cookie `futuro_admin_dispositivo` reconhece o aparelho por 180 dias. Ele usa HttpOnly, Secure e SameSite=Strict, vale só em `/admin` e guarda apenas um identificador aleatório, a validade e uma assinatura HMAC. Não abre o painel: a senha continua obrigatória. O aparelho reconhecido usa uma cota própria de 10 tentativas em 15 minutos, fora das cotas por origem e total, para que um ataque não bloqueie o dono. Trocar a senha ou a chave de assinatura deixa de reconhecer todos os aparelhos.

## Preparação da implantação

1. Use Node.js 22.18 ou superior. Confirme a versão selecionada nas configurações do projeto na Vercel.
2. Configure `DATABASE_URL`, `ADMIN_PASSWORD` e `ADMIN_SESSION_SECRET` separadamente para Preview e produção. A URL de Preview deve apontar para um banco de testes com dados sintéticos.
3. Em um banco de testes com o schema anterior, aplique [o SQL aditivo da Fase 2](../prisma/sql/20261210_admin_security.sql) antes de iniciar a nova versão. O arquivo cria as tabelas de sessões e tentativas em uma transação. O comando de build somente gera o Prisma Client e compila a aplicação.
4. Valide o login, a publicação e a despublicação de um artigo sintético, o formulário MailerLite e a exibição de anúncios em Preview. A política CSP mantém liberados os destinos dos formulários existentes e restringe enquadramento da página, objetos e URL-base.
5. Agende a aplicação do SQL e a atualização dos segredos em produção em uma etapa própria, após aprovação. O SQL aditivo pode coexistir com a aplicação anterior. A troca de senha invalida o cookie antigo e exige um novo login.

## Verificações locais

Execute `npm test` para testar assinatura e expiração, senha, validação de formulários, sanitização HTML e serialização JSON-LD. Execute `npx tsc --noEmit` para verificar TypeScript. Para compilar ou rodar o portal durante os testes, aponte `DATABASE_URL` para um PostgreSQL descartável.

A sanitização é aplicada na renderização. O conteúdo armazenado continua disponível no editor e o portal exibe elementos, atributos, estilos e incorporações permitidos. Os incorporadores reconhecidos são YouTube e Vimeo. Compare amostras de artigos representativos no Preview antes de publicar.
