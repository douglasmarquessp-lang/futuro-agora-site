'use client';

import { useState } from 'react';
import { slugFromTitle } from '../lib/article-slug';
import { ImageUpload } from './cms-editor';

export function SeoFields({ initial }: { initial: { title?: string; slug?: string; seoTitle?: string; description?: string } }) {
  const [title, setTitle] = useState(initial.title ?? '');
  const [slug, setSlug] = useState(initial.slug ?? '');
  const [seoTitle, setSeoTitle] = useState(initial.seoTitle ?? '');
  const [description, setDescription] = useState(initial.description ?? '');
  const generated = slugFromTitle(title);
  return <>
    <div className="form-group"><label htmlFor="article-title">Título do Artigo</label>
      <input id="article-title" name="title" className="form-input" value={title} onChange={e => setTitle(e.target.value)} required maxLength={500} />
      <small>{title.length} caracteres</small>
    </div>
    <div className="form-group"><label htmlFor="article-slug">Slug (URL amigável)</label>
      <input id="article-slug" name="slug" className="form-input" value={slug} onChange={e => setSlug(e.target.value)} placeholder={generated || 'Gerado a partir do título'} maxLength={240} />
      <button type="button" onClick={() => setSlug(generated)}>Gerar slug do título</button>
    </div>
    <div className="form-group"><label htmlFor="article-seoTitle">Título para a busca</label>
      <input id="article-seoTitle" name="seoTitle" className="form-input" value={seoTitle} onChange={e => setSeoTitle(e.target.value)} maxLength={200} />
    </div>
    <div className="form-group"><label htmlFor="article-metaDescription">Meta Descrição para o Google (SEO)</label>
      <input id="article-metaDescription" name="metaDescription" className="form-input" value={description} onChange={e => setDescription(e.target.value)} maxLength={500} />
      <small>{description.length} caracteres. {description ? 'Procure resumir a matéria em até cerca de 160 caracteres.' : 'Adicione uma descrição específica da matéria.'}</small>
    </div>
    <div className="cms-prose">
      <strong>Simulação na busca · {(seoTitle || title).length} caracteres no título</strong>
      <p>{seoTitle || title || 'Título da matéria'}</p>
      <small>futuroagora.tech/artigo/{slug || generated || 'slug'}</small>
      <p>{description || 'Adicione uma descrição para completar a prévia.'}</p>
    </div>
  </>;
}

export function CoverFields({ initial }: { initial: { url?: string; alt?: string; credit?: string; caption?: string } }) {
  const [url, setUrl] = useState(initial.url ?? '');
  const safe = /^https?:\/\//i.test(url) || /^\/(?!\/)/.test(url);
  return <div className="form-group">
    <label htmlFor="article-imageUrl">Link da Imagem de Capa (URL)</label>
    <input id="article-imageUrl" name="imageUrl" className="form-input" value={url} onChange={e => setUrl(e.target.value)} />
    {safe ? <img className="cms-cover-preview" src={url} alt="Prévia da capa" /> : <small>Adicione uma capa para melhorar o compartilhamento.</small>}
    <ImageUpload onImage={setUrl} />
    <label htmlFor="article-imageAlt">Texto alternativo da capa</label>
    <input id="article-imageAlt" name="imageAlt" className="form-input" defaultValue={initial.alt} maxLength={300} />
    <label htmlFor="article-credit">Crédito da capa</label>
    <input id="article-credit" name="credit" className="form-input" defaultValue={initial.credit} maxLength={300} />
    <label htmlFor="article-caption">Legenda da capa</label>
    <input id="article-caption" name="caption" className="form-input" defaultValue={initial.caption} maxLength={500} />
  </div>;
}
