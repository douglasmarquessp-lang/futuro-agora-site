'use client';

import { useEffect, useState } from 'react';

// Mostra o total gravado no cache da página e, ao abrir o artigo, registra a visualização e exibe o total atualizado.
// Recarregar a matéria na mesma aba não conta de novo: a marca fica só no sessionStorage da aba, sem cookie
// e sem nada enviado ao servidor.
export function ArticleViews({ articleId, initial }: { articleId: string; initial: number }) {
  const [views, setViews] = useState(initial);
  useEffect(() => {
    const marca = `fa-vista:${articleId}`;
    try {
      if (sessionStorage.getItem(marca)) return;
      sessionStorage.setItem(marca, '1');
    } catch {
      // Armazenamento indisponível (modo restrito): conta normalmente; o servidor ainda evita repetições.
    }
    fetch('/api/visualizacao', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id: articleId }),
      keepalive: true,
    })
      .then((response) => (response.status === 200 ? response.json() : null))
      .then((data) => { if (typeof data?.views === 'number') setViews(data.views); })
      .catch(() => undefined);
  }, [articleId]);
  return <>{views}</>;
}
