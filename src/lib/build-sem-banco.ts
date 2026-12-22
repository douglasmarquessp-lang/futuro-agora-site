import { connection } from 'next/server';

// Páginas em cache (ISR) sem parâmetros são geradas já no build. Sem banco no build (os previews da
// Vercel não têm DATABASE_URL), a rota passa a ser renderizada sob demanda em vez de congelar uma página
// vazia ou com erro. Fora do build, o erro segue normalmente (o cache anterior continua sendo servido).
export async function semBancoNoBuild<T>(load: () => Promise<T>): Promise<T> {
  try {
    return await load();
  } catch (error) {
    if (process.env.NEXT_PHASE === 'phase-production-build') await connection();
    throw error;
  }
}
