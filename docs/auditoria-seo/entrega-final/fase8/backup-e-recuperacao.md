# Fase 8.2: backup do banco de produção e recuperação (22/12/2026)

> Executado com a sua autorização da Fase 8.2.
>
> **Não foram feitos:** migrações, merge, deploy, mudança de DNS e criação do projeto na Netlify.
>
> **Não foram alterados:**
> - o branch de produção do Neon (só leitura);
> - a integração Neon da Vercel;
> - o FuturoAgora.com.br.
>
> Este documento não contém nenhuma senha, string de conexão ou dado do banco.

## 1. Resultado

| Item | Resultado |
|---|---|
| Branch de backup no Neon | `backup-pre-netlify-20261222` (`br-dawn-king-acikint9`), criado da produção (`br-snowy-art-acks0116`) no LSN `0/20921000`, às **17:40:01 UTC** de 22/12/2026. Endpoint `ep-super-rice-ac0fc1zy`, 0,25 CU, suspende sozinho quando ocioso |
| Conferência do branch | 8 de 8 tabelas do `public` com contagem e md5 de conteúdo **idênticos** aos da produção medidos 12 s antes (17:40:25) |
| Arquivo `pg_dump` | `futuroagora-tech-prod-20261222T174312Z.dump`: formato custom, compressão 9, PostgreSQL 17.9 (conda-forge), estrutura e dados de `public` e `neon_auth`. **547.618 bytes** |
| sha256 do arquivo | `e61f2026c289fd9e0c9fa07c65b701bd7ec89e0892bf8a4237f62df35c5ac9c2` |
| Conteúdo do arquivo (`pg_restore --list`) | 86 entradas: 17 tabelas com dados, 37 índices (16 explícitos e os demais de restrições), 31 restrições (10 chaves estrangeiras), 2 funções, 2 gatilhos e o schema `neon_auth` |
| Restauração de teste | PostgreSQL 17.9 descartável nesta máquina. **0 erros** com `ON_ERROR_STOP` (ver 3.3 sobre o `pg_attver`) |
| Comparação dos dados | **17 de 17 tabelas idênticas** ao branch de backup, em contagem e md5 do conteúdo completo de todas as linhas |
| Comparação da estrutura | Índices (37), gatilhos (2), restrições (31), funções (2) e colunas (118): **md5 idênticos** |
| Teste funcional | No banco restaurado, os gatilhos registraram a edição e a publicação; depois tudo foi revertido |
| Banco descartável | Apagado depois do teste |

### Números de referência no momento do backup

| Item | Valor |
|---|---|
| Artigos | 69, todos publicados, com 69 slugs distintos. Impressão dos ids e slugs: md5 `96e9aaad153c2da450cf875c327cbcfd` |
| Visualizações | **9.064** (eram 9.061 na leitura da Fase 8.1: 3 visitas nesse meio-tempo) |
| Mídias | 2 (`a08e85ee…` com 18.138 bytes e `baefe658…` com 222.686 bytes), ambas com sha256 igual ao id |
| Demais tabelas | `ArticleCms` 2 · `ArticlePublication` 3 · `ArticleEditorialEdit` 1 · `AdminSession` 1 · `AdminLoginAttempt` 2 · `ArticleSlugRedirect` 0 |
| `neon_auth` (Neon Auth, criado pela integração da Vercel) | 9 tabelas: 1 linha de configuração e **nenhum usuário, sessão ou conta** |

### Impressão por tabela (contagem e md5 do conteúdo)

```
neon_auth.account 0 d41d8cd98f00b204e9800998ecf8427e
neon_auth.invitation 0 d41d8cd98f00b204e9800998ecf8427e
neon_auth.jwks 0 d41d8cd98f00b204e9800998ecf8427e
neon_auth.member 0 d41d8cd98f00b204e9800998ecf8427e
neon_auth.organization 0 d41d8cd98f00b204e9800998ecf8427e
neon_auth.project_config 1 f4d433b042adcc301e5643be90faa5ae
neon_auth.session 0 d41d8cd98f00b204e9800998ecf8427e
neon_auth.user 0 d41d8cd98f00b204e9800998ecf8427e
neon_auth.verification 0 d41d8cd98f00b204e9800998ecf8427e
public.AdminLoginAttempt 2 c181d35fd3550b04e4653c22dc365160
public.AdminSession 1 18a1fbe1ccbf68652debc1743f285745
public.Article 69 8199b008ac47ecf52af53e8647117119
public.ArticleCms 2 fde0c8015712a275b8fa8df93481f78a
public.ArticleEditorialEdit 1 eae782cd4b586df0d564be3ca0ff613c
public.ArticleMedia 2 fcad13eac6bf17e5f1ac981f2e77b892
public.ArticlePublication 3 fd0eed40a506da956c3b4111549f9b18
public.ArticleSlugRedirect 0 d41d8cd98f00b204e9800998ecf8427e
```

A consulta usada, que só lê, serve para conferir qualquer banco no futuro:

```sql
select table_schema||'.'||table_name,
  (xpath('/row/c/text()', query_to_xml(format('select count(*) as c from %I.%I', table_schema, table_name), false, true, '')))[1]::text,
  (xpath('/row/c/text()', query_to_xml(format('select md5(coalesce(string_agg(t::text, %L order by t::text), %L)) as c from %I.%I t', '|', '', table_schema, table_name), false, true, '')))[1]::text
from information_schema.tables
where table_schema in ('public','neon_auth') and table_type='BASE TABLE' order by 1;
```

O md5 de `Article` muda a cada visualização contada. Para comparar com a produção mais tarde, use a contagem, a impressão dos ids e a soma de visualizações (que só pode ter subido).

## 2. Proteção do backup e das credenciais

- **Nenhuma senha passou pela conversa.**
  - Só para o dump, foi criado no **branch de backup** um usuário temporário de leitura (`backup_leitura_tmp`), com validade de 1 dia.
  - A senha foi **sorteada pelo próprio servidor** (`gen_random_bytes`) e devolvida **cifrada** com uma chave RSA pública gerada nesta sessão.
  - Só a chave privada local, que nunca foi exibida, conseguia abri-la.
  - Depois do dump, o usuário foi **removido** do branch e a senha deixou de valer. A senha decifrada e as chaves foram apagadas desta máquina.
- **Acesso de rede:** a liberação do endpoint do backup nesta sessão foi pedida para o uso e **retirada** logo depois.
- **Efeito no branch de backup:** a extensão `pgcrypto` foi criada e removida na mesma transação, e o usuário temporário também já não existe. Os dados do branch continuam idênticos ao instante do backup.
- **O arquivo de dump:**
  - fica **fora do GitHub**, na área temporária desta sessão, com permissão `600`;
  - o SQL intermediário da restauração foi apagado.

  Essa área **some quando a sessão é encerrada**. A cópia durável é o **branch de backup no Neon**, que não expira sozinho.
- **Cópia fora do Neon:** o dump contém o banco completo, incluindo a configuração do `neon_auth` e as sessões do painel. Por isso não foi anexado à conversa. Se você quiser uma cópia fora do Neon, há duas opções:
  1. você mesmo gera o dump num computador (seção 3.4);
  2. sob seu pedido expresso, eu envio o arquivo cifrado com uma senha que você define fora da conversa.

## 3. Procedimentos de recuperação

Ordem de preferência: do que preserva mais dados para o que preserva menos.

### 3.1 Corrigir linhas específicas (preserva tudo que veio depois do backup)

1. No console do Neon, abra o **SQL Editor** e selecione o branch `backup-pre-netlify-20261222` para consultar o estado antigo.
2. Compare com a produção (`main`) e identifique o que mudou depois de 17:40 UTC de 22/12/2026, por `Article.updatedAt`, `createdAt` e as tabelas de auditoria.
3. Na produção, corrija **só as linhas afetadas**, numa transação, copiando os valores do branch de backup.

Para correções editoriais, o script da Fase 5 já faz isso campo a campo, com backup e hash.

### 3.2 Voltar a produção inteira ao estado do backup (perde o que veio depois)

1. Antes de tudo, **exporte** o que mudou depois de 17:40 UTC (passo 2 da seção 3.1), para regravar depois.
2. No console do Neon, abra o branch `main` → **Restore** → **from another branch** → `backup-pre-netlify-20261222`. Ao restaurar, o Neon guarda o estado anterior num branch de segurança.
3. Confira com a consulta da seção 1.
4. O endpoint e a string de conexão da produção não mudam, então a Vercel e a Netlify continuam funcionando sem nenhum ajuste.

**Observação:** a restauração por horário (PITR) só cobre **6 horas** no plano gratuito. Para pontos mais antigos, vale o branch de backup.

### 3.3 Restaurar o arquivo de dump

**Num branch novo do Neon** (é PostgreSQL 17 do próprio Neon):

```
pg_restore --no-owner --no-privileges --exit-on-error -d "<conexão do branch novo>" futuroagora-tech-prod-20261222T174312Z.dump
```

**Num PostgreSQL 17 comum:** o dump traz 24 linhas `ALTER TABLE … SET (pg_attver=…)`. São marcações internas de versão de coluna do Neon, sem efeito nos dados, que o PostgreSQL padrão não reconhece. Filtre-as:

```
pg_restore --no-owner --no-privileges -f - futuroagora-tech-prod-20261222T174312Z.dump \
  | grep -v "SET (pg_attver=" \
  | psql -v ON_ERROR_STOP=1 -d <banco vazio>
```

Foi assim que a restauração de teste passou sem erro.

**Antes de restaurar:** confira o sha256 do arquivo (seção 1).

### 3.4 Gerar você mesmo um dump num computador (opcional)

Num computador com PostgreSQL 17 instalado (cliente `pg_dump` versão 17):

1. No console do Neon, escolha o branch `backup-pre-netlify-20261222` → **Connect** → copie a conexão **direta** (sem `-pooler`).
2. Rode:

   ```
   pg_dump -Fc -Z 9 --no-owner --no-privileges -f backup.dump "<conexão>"
   ```

3. Guarde o arquivo num lugar privado (fora do GitHub) e não compartilhe a conexão.

## 4. Pontos de volta registrados

| Camada | Ponto de volta |
|---|---|
| Banco | Branch `backup-pre-netlify-20261222` (`br-dawn-king-acikint9`), 22/12/2026 17:40:01 UTC, e dump com sha256 `e61f2026…c9c2` |
| Código | `main` em `98cece3`. A tag `antes-netlify` será criada no merge (Fase 8.5) |
| Hospedagem | Vercel `dpl_F2e1jiFo77TX2wcmGEppLqmfAY2B` (produção atual), candidato a Instant Rollback |
| DNS | Raiz A `216.198.79.1`; `www` CNAME `53bce4bd9b8875ba.vercel-dns-017.com` (Hostinger) |

## 5. Neon depois da operação

| Item | Antes (Fase 8.1) | Depois |
|---|---|---|
| Branches | 2 de 10 | **3 de 10** (`main`, `homologacao-fase7`, `backup-pre-netlify-20261222`) |
| Computação no mês (projeto) | 30,6 CU-h | **31,2 CU-h** de 100. Inclui o tráfego normal do site no período. O endpoint do backup trabalhou só alguns minutos |
| Armazenamento | Branch de produção com 33 MB | Inalterado. O branch de backup compartilha os dados com a produção (copy-on-write) e só passa a ocupar espaço próprio quando a produção muda. Limite: 1 GB por projeto |
| Integração Neon da Vercel | Mantida | **Mantida**, sem nenhuma alteração |

**Cuidados com o branch de backup:**
- não apague o branch nem o use para gravar;
- se precisar consultá-lo, use o SQL Editor do Neon;
- quando o endpoint dele estiver ocioso, ele suspende sozinho e não consome computação.
