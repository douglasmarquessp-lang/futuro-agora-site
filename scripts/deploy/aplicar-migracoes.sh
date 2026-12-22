#!/usr/bin/env bash
# Aplica os quatro SQL aditivos, na ordem, cada um na sua própria transação (BEGIN/COMMIT do arquivo).
# Não usa "psql -1": os arquivos já têm BEGIN/COMMIT, e "-1" geraria transações redundantes.
# ON_ERROR_STOP=1 interrompe no primeiro erro: o arquivo com erro é revertido por inteiro e os seguintes não rodam.
# Arquivo já aplicado (tabela existente) é pulado, o que permite retomar com segurança depois de uma falha.
#
# Uso: DATABASE_URL=... MIGRACOES_CONFIRM=aplicar-migracoes-aditivas bash scripts/deploy/aplicar-migracoes.sh
# Banco fora do loopback exige também MIGRACOES_TARGET=producao-autorizada (somente com autorização expressa).
# Nunca usar "prisma db push".
set -euo pipefail

: "${DATABASE_URL:?Defina DATABASE_URL}"
if [ "${MIGRACOES_CONFIRM:-}" != "aplicar-migracoes-aditivas" ]; then
  echo "Defina MIGRACOES_CONFIRM=aplicar-migracoes-aditivas para gravar." >&2
  exit 2
fi
host=$(node -e 'const u=new URL(process.argv[1]); const k=[...u.searchParams.keys()].map(x=>x.toLowerCase()); console.log(k.some(x=>["host","hostaddr","service"].includes(x)) ? "remoto" : u.hostname)' "$DATABASE_URL")
case "$host" in
  127.0.0.1|localhost|"[::1]") ;;
  *)
    if [ "${MIGRACOES_TARGET:-}" != "producao-autorizada" ]; then
      echo "Banco fora do loopback: defina MIGRACOES_TARGET=producao-autorizada somente com autorização expressa." >&2
      exit 2
    fi ;;
esac

dir="$(cd "$(dirname "${BASH_SOURCE[0]}")/../.." && pwd)/prisma/sql"
PSQL=(psql "$DATABASE_URL" -X -q -v ON_ERROR_STOP=1)

# arquivo:tabela criada por ele
for item in \
  20261222_article_date_audit.sql:ArticleDateAudit \
  20261223_article_editorial_review.sql:ArticleEditorialReview \
  20261224_article_correction_audit.sql:ArticleCorrectionAudit \
  20261225_article_correction_note.sql:ArticleCorrectionNote; do
  arquivo=${item%%:*}; tabela=${item#*:}
  existe=$("${PSQL[@]}" -At -c "SELECT to_regclass('public.\"$tabela\"') IS NOT NULL")
  if [ "$existe" = "t" ]; then
    echo "= $arquivo: já aplicado (tabela $tabela existe), pulado"
    continue
  fi
  echo "+ $arquivo"
  "${PSQL[@]}" -f "$dir/$arquivo"
done
echo "Migrações aditivas concluídas."
