'use client';

import { useState } from 'react';
import { EDITORIAL_CHECKLIST } from '../lib/editorial-checklist';

type Review = {
  sources: string[];
  evidenceNotes: string | null;
  imageAuthor: string | null;
  imageLicense: string | null;
  imageSourceUrl: string | null;
  imageAiGenerated: boolean;
  sponsored: boolean;
  sponsorName: string | null;
  checklist: string[];
} | null;

// Fontes, evidências, direitos da imagem, patrocínio e checklist editorial.
// Sem a tabela ArticleEditorialReview (migração não aplicada), os campos ficam
// desativados e não são enviados: o artigo continua sendo salvo normalmente.
export function EditorialReviewFields({ available, initial }: { available: boolean; initial: Review }) {
  const [sponsored, setSponsored] = useState(Boolean(initial?.sponsored));
  return (
    <fieldset className="form-group editorial-review" disabled={!available} style={{ border: '2px solid var(--border)', padding: '15px', borderRadius: '4px' }}>
      <legend style={{ fontWeight: 800 }}>Revisão editorial</legend>
      {!available && (
        <p role="note" style={{ fontSize: '0.8rem', color: 'var(--muted)' }}>
          Indisponível neste ambiente até a aplicação do SQL 20261223_article_editorial_review.sql. O artigo pode ser salvo normalmente.
        </p>
      )}

      <label htmlFor="review-sources">Fontes (uma URL por linha)</label>
      <textarea id="review-sources" name="reviewSources" className="form-input" rows={3} maxLength={8000}
        defaultValue={initial?.sources.join('\n')} placeholder="https://… comunicado oficial, documento, artigo científico" />

      <label htmlFor="review-evidence">Evidências e observações da apuração</label>
      <textarea id="review-evidence" name="reviewEvidence" className="form-input" rows={3} maxLength={5000}
        defaultValue={initial?.evidenceNotes ?? ''} placeholder="Ex.: data confirmada no comunicado de 12/08; número citado na página 4 do relatório." />

      <div style={{ display: 'grid', gap: '8px', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', marginTop: '10px' }}>
        <div>
          <label htmlFor="review-image-author">Autor da imagem de capa</label>
          <input id="review-image-author" name="reviewImageAuthor" className="form-input" maxLength={200} defaultValue={initial?.imageAuthor ?? ''} />
        </div>
        <div>
          <label htmlFor="review-image-license">Licença da imagem</label>
          <input id="review-image-license" name="reviewImageLicense" className="form-input" maxLength={200} list="review-licenses"
            defaultValue={initial?.imageLicense ?? ''} placeholder="Ex.: Licença Unsplash, CC BY 4.0, divulgação" />
          <datalist id="review-licenses">
            <option value="Licença Unsplash" />
            <option value="Licença Pexels" />
            <option value="CC BY 4.0" />
            <option value="CC BY-SA 3.0 IGO" />
            <option value="CC BY 2.0" />
            <option value="Domínio público (NASA)" />
            <option value="Material de divulgação (uso editorial)" />
            <option value="Imagem própria" />
            <option value="Imagem gerada por IA" />
          </datalist>
        </div>
        <div>
          <label htmlFor="review-image-source">URL de origem da imagem</label>
          <input id="review-image-source" name="reviewImageSourceUrl" type="url" className="form-input" maxLength={1000} defaultValue={initial?.imageSourceUrl ?? ''} />
        </div>
      </div>
      <label className="form-checkbox">
        <input type="checkbox" name="reviewImageAi" defaultChecked={Boolean(initial?.imageAiGenerated)} /> Imagem de capa gerada por IA (o site exibirá o aviso “Imagem ilustrativa gerada por IA”)
      </label>

      <label className="form-checkbox">
        <input type="checkbox" name="reviewSponsored" checked={sponsored} onChange={(event) => setSponsored(event.target.checked)} /> Conteúdo patrocinado
      </label>
      {sponsored && (
        <>
          <label htmlFor="review-sponsor">Patrocinador (exibido no topo do artigo)</label>
          <input id="review-sponsor" name="reviewSponsorName" className="form-input" maxLength={200} required defaultValue={initial?.sponsorName ?? ''} />
        </>
      )}

      <p style={{ fontWeight: 800, marginTop: '12px' }}>Checklist antes de publicar</p>
      {EDITORIAL_CHECKLIST.map(([id, label]) => (
        <label key={id} className="form-checkbox" style={{ display: 'block' }}>
          <input type="checkbox" name="reviewChecklist" value={id} defaultChecked={initial?.checklist.includes(id)} /> {label}
        </label>
      ))}
    </fieldset>
  );
}
