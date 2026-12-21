'use client';

import { type ReactNode, useCallback, useEffect, useRef, useState } from 'react';
import { editorialWarnings, readEditorialReviewForm, EMPTY_REVIEW } from '../lib/editorial-checklist';

function field(form: HTMLFormElement, name: string) {
  const element = form.elements.namedItem(name);
  return element instanceof HTMLInputElement || element instanceof HTMLTextAreaElement ? element.value : '';
}

// Pendências editoriais calculadas a partir dos campos atuais do formulário.
function currentWarnings(form: HTMLFormElement, referenceDate?: string) {
  const data = new FormData(form);
  return editorialWarnings({
    title: field(form, 'title'),
    seoTitle: field(form, 'seoTitle'),
    metaDescription: field(form, 'metaDescription'),
    excerpt: field(form, 'excerpt'),
    content: field(form, 'content'),
    imageUrl: field(form, 'imageUrl'),
    imageAlt: field(form, 'imageAlt'),
    credit: field(form, 'credit'),
    caption: field(form, 'caption'),
    review: readEditorialReviewForm(data) ?? EMPTY_REVIEW,
    referenceDate: referenceDate ?? new Date(),
  });
}

// Pede confirmação antes de alterações editoriais relevantes em matéria publicada:
// despublicar (inclusive via "Salvar rascunho") ou trocar o slug. O servidor também exige o campo.
// Antes de publicar, lista as pendências do checklist editorial (aviso, não bloqueio).
export function CmsSaveForm({ action, published, slug, referenceDate, children }: {
  action: (data: FormData) => void | Promise<void>;
  published: boolean;
  slug?: string;
  referenceDate?: string;
  children: ReactNode;
}) {
  const formRef = useRef<HTMLFormElement>(null);
  const [warnings, setWarnings] = useState<string[]>([]);
  const refresh = useCallback(() => {
    if (formRef.current) setWarnings(currentWarnings(formRef.current, referenceDate));
  }, [referenceDate]);
  useEffect(() => { refresh(); }, [refresh]);

  return <form ref={formRef} action={action} onInput={refresh} onChange={refresh} onSubmit={(event) => {
    const form = event.currentTarget;
    const confirmation = form.elements.namedItem('confirmRelevant');
    if (confirmation instanceof HTMLInputElement) confirmation.value = '';
    const submitter = (event.nativeEvent as SubmitEvent).submitter;
    const publishBox = form.elements.namedItem('published');
    const savingDraft = submitter instanceof HTMLButtonElement && submitter.name === 'saveDraft';
    const publishing = !savingDraft && publishBox instanceof HTMLInputElement && publishBox.checked;

    if (publishing) {
      const pending = currentWarnings(form, referenceDate);
      if (pending.length && !window.confirm(`Pendências editoriais antes de publicar:\n\n- ${pending.join('\n- ')}\n\nPublicar mesmo assim?`)) {
        event.preventDefault();
        return;
      }
    }

    if (!published) return;
    const slugField = form.elements.namedItem('slug');
    const unpublishing = savingDraft || (publishBox instanceof HTMLInputElement && !publishBox.checked);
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
  }}>
    <input type="hidden" name="confirmRelevant" defaultValue="" />
    <aside className="editorial-warnings" aria-live="polite" style={{ border: '2px solid var(--gold)', padding: '12px', borderRadius: '4px', marginBottom: '20px', fontSize: '0.85rem' }}>
      <strong>Checklist editorial — {warnings.length ? `${warnings.length} pendência(s)` : 'sem pendências'}</strong>
      {warnings.length > 0 && <ul style={{ paddingLeft: '18px', marginTop: '6px' }}>{warnings.map((warning) => <li key={warning}>{warning}</li>)}</ul>}
    </aside>
    {children}
  </form>;
}
