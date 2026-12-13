'use client';

import { type ReactNode } from 'react';

export function CmsDelete({ action, children }: { action: (data: FormData) => void | Promise<void>; children: ReactNode }) {
  return <form action={action} onSubmit={(event) => {
    if (!window.confirm('Excluir este artigo definitivamente?')) {
      event.preventDefault();
      return;
    }
    const confirmation = event.currentTarget.elements.namedItem('confirmDelete');
    if (confirmation instanceof HTMLInputElement) confirmation.value = 'on';
  }}><input type="hidden" name="confirmDelete" defaultValue="" />{children}</form>;
}
