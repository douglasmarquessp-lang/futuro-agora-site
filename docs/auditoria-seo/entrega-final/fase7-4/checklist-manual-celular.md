# Checklist manual da homologação no celular (Fase 7.4)

- **Endereço:** `https://futuroagora-tech-homologacao.netlify.app`
- **Deploy:** `6b2a966c0b41de6a77a454dd` (commit `5ffcb2f`)
- **Tempo estimado:** 15 a 20 minutos.

> **Nunca cole senhas na conversa.** Ao terminar, responda só com os números dos itens e "ok" ou "falhou", por exemplo: "1 a 12 ok, 9 falhou: o título não mudou na home".

## Como entrar

1. Use o navegador do celular (Chrome ou Safari) **numa aba anônima**.
2. Abra o endereço acima. Aparece primeiro o **login da Netlify**: o projeto é privado. Entre com a sua conta Netlify.
3. Depois aparece a **caixa de login do navegador** (Basic). Use o valor de `HOMOLOGACAO_ACESSO`:
   - em "Usuário", o que vem **antes** do `:`;
   - em "Senha", o que vem **depois** do `:`.

## 1. Proteção de acesso
- [ ] **1.1** Na caixa de login do navegador, toque em **Cancelar**. Deve aparecer só o texto "Acesso restrito à homologação.".
- [ ] **1.2** Recarregue e entre com a credencial certa. A home deve abrir.

## 2. Modo homologação
- [ ] **2.1** No topo de todas as páginas aparece a faixa de aviso de homologação.
- [ ] **2.2** Não aparece nenhum anúncio nem espaço reservado para anúncio.
- [ ] **2.3** O formulário de newsletter aparece **desativado**: campo e botão acinzentados, sem envio.

## 3. Páginas públicas
- [ ] **3.1 Home** abre com as matérias e imagens.
- [ ] **3.2 Categorias:** abra `/categoria/inteligencia-artificial` e `/categoria/games`.
- [ ] **3.3 Paginação:**
  - em `/noticias`, role até o fim e toque em **Próxima →**: o endereço termina em `?page=2` e mostra outras matérias;
  - abra `/noticias?page=999`: deve aparecer "página não encontrada";
  - abra `/?page=2`: deve levar para `/noticias?page=2`.
- [ ] **3.4 Pesquisa:** busque "inteligência" e confira que aparecem resultados.
- [ ] **3.5 Artigo piloto:**
  - abra `/artigo/bmw-m4-alto-desempenho`;
  - no fim, devem aparecer as **fontes** e a seção **"Correções e atualizações"**.
- [ ] **3.6 Institucionais:**
  - `/sobre-nos`, `/contato`, `/politica-editorial`, `/politica-de-correcoes`, `/politica-de-privacidade` e `/termos-de-uso` abrem normalmente;
  - nessas páginas não há anúncios.
- [ ] **3.7 Sitemap e RSS:** `/sitemap.xml` e `/rss.xml` abrem como lista de endereços e matérias. A aparência pode ser de "código".

## 4. Painel: login e upload
- [ ] **4.1** Abra `/admin` e entre com o valor de `ADMIN_PASSWORD`. Deve aparecer "Painel Administrativo".
- [ ] **4.2 Upload:**
  - no formulário de novo artigo, no campo de imagem de capa, escolha uma foto **pequena** da galeria;
  - deve aparecer "Imagem disponível.";
  - o campo "Link da Imagem de Capa (URL)" é preenchido com `/media/...`.

## 5. Rascunho
- [ ] **5.1** Preencha:
  - **Título:** `Teste manual da homologação`
  - **Slug:** `homologacao-teste-manual` (exatamente assim, para a limpeza automática encontrá-lo)
  - **Autor:** `Teste de homologação`
  - **Categoria:** Ciência e Espaço
  - **Resumo**, **Meta descrição** e **Conteúdo:** qualquer texto curto
- [ ] **5.2** **Desmarque** "Publicar Artigo Oficialmente" e toque em **Publicar Artigo**. Na lista, o artigo deve aparecer como **Rascunho**.
- [ ] **5.3** Noutra aba, abra `/artigo/homologacao-teste-manual`. Deve aparecer "página não encontrada": rascunho não é público.

## 6. Publicação
- [ ] **6.1** No painel, toque em **Editar** no artigo de teste.
- [ ] **6.2** Em "Fontes", escreva `https://example.com/fonte-de-teste`.
- [ ] **6.3** **Marque** "Publicar Artigo Oficialmente" e toque em **Salvar Alterações**. Se o navegador pedir, confirme. Na lista, o artigo deve aparecer como **Publicado**.
- [ ] **6.4** Abra `/artigo/homologacao-teste-manual`. O artigo aparece.
- [ ] **6.5** Abra a home e `/categoria/ciencia-e-espaco`. O artigo de teste aparece **na hora**, sem esperar o cache.

## 7. Contador de visualizações
- [ ] **7.1** No artigo de teste, anote o número de visualizações.
- [ ] **7.2** Recarregue a página duas vezes. O número **não deve subir** de novo nesta aba: é a proteção contra contagem repetida.

## 8. Edição propagada
- [ ] **8.1** No painel, edite o artigo de teste e troque o título para `Teste manual da homologação editado`. Salve.
- [ ] **8.2** Abra o artigo e a home. O **título novo** aparece imediatamente.

## 9. Despublicação
- [ ] **9.1** Edite o artigo de teste, **desmarque** "Publicar Artigo Oficialmente" e salve.
- [ ] **9.2** Abra `/artigo/homologacao-teste-manual`. Deve aparecer "página não encontrada".
- [ ] **9.3** Na home e em `/categoria/ciencia-e-espaco`, o artigo **não aparece mais**.

## 10. Exclusão (limpeza)
- [ ] **10.1** No painel, toque em **Excluir** no artigo de teste e confirme. Ele some da lista.

  Se preferir, pule este passo: eu removo o artigo e a imagem de teste depois, direto no banco de homologação.

## 11. Saída
- [ ] **11.1** Toque em **Sair (Logout)**.
- [ ] **11.2** Abra `/admin` de novo. O painel deve pedir a senha novamente.

## 12. Opcional, num computador: revalidação editorial remota

Este passo só funciona num terminal, com o repositório clonado e a dependência `@prisma/client` instalada. Ele **não grava nada no banco**: só pede ao site que limpe o cache.

As variáveis são digitadas no seu próprio terminal e **não** devem ser coladas na conversa:

```
read -rs REVALIDACAO_SEGREDO; export REVALIDACAO_SEGREDO
read -rs REVALIDACAO_ACESSO;  export REVALIDACAO_ACESSO
REVALIDACAO_URL=https://futuroagora-tech-homologacao.netlify.app \
  node scripts/editorial-corrections/apply.mjs --revalidar
```

- O esperado é: `Cache do site invalidado em futuroagora-tech-homologacao.netlify.app.`
- Se a proteção de equipe da Netlify bloquear o terminal (HTTP 401 ou 302), me avise. Desligo essa proteção por alguns minutos, só durante o teste.

## Depois do teste

Me avise sem informar valores. Em seguida eu:
- confiro no banco de homologação que o artigo de teste foi gravado lá, e não na produção;
- removo o que tiver sobrado;
- confiro se houve erros nas funções;
- confirmo que o projeto continua privado.
