'use client';

import { type ReactNode } from 'react';

// Pede confirmação antes de alterações editoriais relevantes em matéria publicada:
// despublicar (inclusive via "Salvar rascunho") ou trocar o slug. O servidor também exige o campo.
export function CmsSaveForm({ action, published, slug, children }: {
  action: (data: FormData) => void | Promise<void>;
  published: boolean;
  slug?: string;
  children: ReactNode;
}) {
  return <form action={action} onSubmit={(event) => {
    const form = event.currentTarget;
    const confirmation = form.elements.namedItem('confirmRelevant');
    if (confirmation instanceof HTMLInputElement) confirmation.value = '';
    if (!published) return;
    const submitter = (event.nativeEvent as SubmitEvent).submitter;
    const publishBox = form.elements.namedItem('published');
    const slugField = form.elements.namedItem('slug');
    const unpublishing = (submitter instanceof HTMLButtonElement && submitter.name === 'saveDraft')
      || (publishBox instanceof HTMLInputElement && !publishBox.checked);
    const newSlug = slugField instanceof HTMLInputElement ? slugField.value.trim() : slug;
    const slugChanged = Boolean(slug && newSlug && newSlug !== slug);
    if (!unpublishing && !slugChanged) return;
    const reasons = [
      unpublishing && 'a matéria sairá do ar e das listagens, do sitemap e do RSS',
      slugChanged && 'a URL pública mudará (o endereço antigo redirecionará para o novo)',
    ].filter(Boolean).join('; ');
    if (!window.confirm(`Confirmar alteração editorial relevante: ${reasons}?`)) {
      event.preventDefault();
      return;
    }
    if (confirmation instanceof HTMLInputElement) confirmation.value = 'on';
  }}><input type="hidden" name="confirmRelevant" defaultValue="" />{children}</form>;
}
