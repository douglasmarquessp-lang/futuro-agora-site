'use client';

import { useEffect, useState } from 'react';

// Mostra o total gravado no cache da página e, ao abrir o artigo, registra a visualização e exibe o total atualizado.
export function ArticleViews({ articleId, initial }: { articleId: string; initial: number }) {
  const [views, setViews] = useState(initial);
  useEffect(() => {
    fetch('/api/visualizacao', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id: articleId }),
      keepalive: true,
    })
      .then((response) => (response.ok ? response.json() : null))
      .then((data) => { if (typeof data?.views === 'number') setViews(data.views); })
      .catch(() => undefined);
  }, [articleId]);
  return <>{views}</>;
}
