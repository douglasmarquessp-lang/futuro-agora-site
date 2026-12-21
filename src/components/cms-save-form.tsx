'use client';

import { type ReactNode, useCallback, useEffect, useRef, useState } from 'react';
import { draftFromForm, editorialWarnings, sponsorshipProblem } from '../lib/editorial-checklist';

// Pendências editoriais calculadas a partir dos campos atuais do formulário (mesmo cálculo do servidor).
function currentDraft(form: HTMLFormElement, referenceDate?: string) {
  return draftFromForm(new FormData(form), referenceDate);
}

// Pede confirmação antes de alterações editoriais relevantes em matéria publicada:
// despublicar (inclusive via "Salvar rascunho") ou trocar o slug. O servidor também exige o campo.
// Antes de publicar, lista as pendências do checklist editorial e envia as confirmadas
// (acknowledgedWarnings); o servidor recusa publicação com pendência não confirmada
// ou conteúdo pago sem identificação.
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
    if (formRef.current) setWarnings(editorialWarnings(currentDraft(formRef.current, referenceDate)));
  }, [referenceDate]);
  useEffect(() => { refresh(); }, [refresh]);

  return <form ref={formRef} action={action} onInput={refresh} onChange={refresh} onSubmit={(event) => {
    const form = event.currentTarget;
    const confirmation = form.elements.namedItem('confirmRelevant');
    if (confirmation instanceof HTMLInputElement) confirmation.value = '';
    const acknowledged = form.elements.namedItem('acknowledgedWarnings');
    if (acknowledged instanceof HTMLInputElement) acknowledged.value = '';
    const submitter = (event.nativeEvent as SubmitEvent).submitter;
    const publishBox = form.elements.namedItem('published');
    const savingDraft = submitter instanceof HTMLButtonElement && submitter.name === 'saveDraft';
    const publishing = !savingDraft && publishBox instanceof HTMLInputElement && publishBox.checked;

    if (publishing) {
      const draft = currentDraft(form, referenceDate);
      const blocked = sponsorshipProblem(draft);
      if (blocked) {
        window.alert(`Publicação bloqueada: ${blocked}`);
        event.preventDefault();
        return;
      }
      const pending = editorialWarnings(draft);
      if (pending.length && !window.confirm(`Pendências editoriais antes de publicar:\n\n- ${pending.join('\n- ')}\n\nPublicar mesmo assim?`)) {
        event.preventDefault();
        return;
      }
      if (acknowledged instanceof HTMLInputElement) acknowledged.value = JSON.stringify(pending);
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
    <input type="hidden" name="acknowledgedWarnings" defaultValue="" />
    <aside className="editorial-warnings" aria-live="polite" style={{ border: '2px solid var(--gold)', padding: '12px', borderRadius: '4px', marginBottom: '20px', fontSize: '0.85rem' }}>
      <strong>Checklist editorial — {warnings.length ? `${warnings.length} pendência(s)` : 'sem pendências'}</strong>
      {warnings.length > 0 && <ul style={{ paddingLeft: '18px', marginTop: '6px' }}>{warnings.map((warning) => <li key={warning}>{warning}</li>)}</ul>}
    </aside>
    {children}
  </form>;
}
