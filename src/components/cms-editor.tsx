'use client';

import dynamic from 'next/dynamic';
import { useEffect, useState } from 'react';

const VisualEditor = dynamic(() => import('./cms-visual-editor'), { ssr: false });

async function cmsRequest(body: FormData | object) {
  const json = !(body instanceof FormData);
  const response = await fetch('/api/admin/cms', {
    method: 'POST',
    headers: json ? { 'Content-Type': 'application/json' } : undefined,
    body: json ? JSON.stringify(body) : body,
  });
  const result = await response.json();
  if (!response.ok) throw new Error(result.error || 'Operação indisponível.');
  return result;
}

export function ImageUpload({ onImage }: { onImage: (url: string) => void }) {
  const [status, setStatus] = useState('');
  return <label className="cms-upload">
    Enviar imagem
    <input type="file" accept="image/jpeg,image/png,image/webp" onChange={async (event) => {
      const input = event.currentTarget;
      const file = input.files?.[0];
      if (!file) return;
      if (file.size > 3_500_000) { setStatus('A imagem deve ter até 3,5 MB.'); input.value = ''; return; }
      const form = new FormData();
      form.set('image', file);
      setStatus('Enviando imagem…');
      input.disabled = true;
      try {
        const { url } = await cmsRequest(form);
        onImage(url);
        setStatus('Imagem disponível.');
      } catch (error) { setStatus(error.message); }
      finally { input.disabled = false; input.value = ''; }
    }} />
    <span role="status">{status}</span>
  </label>;
}

export function CmsEditor({ initial }: { initial: string }) {
  const [source, setSource] = useState(initial);
  const [mode, setMode] = useState<'source' | 'visual' | 'markdown' | 'preview'>('source');
  const [normalized, setNormalized] = useState('');
  const [markdown, setMarkdown] = useState('');
  const [words, setWords] = useState(0);
  const [status, setStatus] = useState('');
  const [loading, setLoading] = useState(false);
  const minutes = Math.max(1, Math.ceil(words / 200));

  useEffect(() => {
    const text = new DOMParser().parseFromString(source.replace(/>(?=<)/g, '> '), 'text/html').body.textContent ?? '';
    setWords(Array.from(new Intl.Segmenter('pt-BR', { granularity: 'word' }).segment(text)).filter((part) => part.isWordLike).length);
  }, [source]);

  async function prepare(target: 'visual' | 'preview' | 'import') {
    setLoading(true);
    setStatus('');
    try {
      const { html } = await cmsRequest({ source: target === 'import' ? markdown : source, format: target === 'import' ? 'markdown' : 'legacy' });
      if (target === 'import') { setSource(html); setMode('source'); }
      else { setNormalized(html); setMode(target); }
    } catch (error) { setStatus(error.message); }
    finally { setLoading(false); }
  }

  function insertImage(url: string) {
    const alt = window.prompt('Texto alternativo da imagem') ?? '';
    const escape = (text: string) => text.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;');
    if (!/^https?:\/\//i.test(url) && !/^\/(?!\/)/.test(url)) { setStatus('Use uma URL HTTP(S) ou um caminho do portal.'); return; }
    setSource((current) => `${current}\n<figure><img src="${escape(url)}" alt="${escape(alt)}"></figure>`);
    setMode('source');
  }

  return <div className="form-group">
    <label htmlFor="article-content">Conteúdo Principal</label>
    <div className="cms-tools">
      <button type="button" onClick={() => setMode('source')}>HTML / texto</button>
      <button type="button" disabled={loading} onClick={() => prepare('visual')}>Editor visual</button>
      <button type="button" onClick={() => setMode('markdown')}>Importar Markdown</button>
      <button type="button" disabled={loading} onClick={() => prepare('preview')}>Prévia</button>
      <button type="button" onClick={() => { const url = window.prompt('URL da imagem'); if (url) insertImage(url); }}>Imagem por URL</button>
    </div>
    <textarea id="article-content" name="content" className="form-input" rows={10} hidden={mode !== 'source'} value={source} onChange={(event) => setSource(event.target.value)} />
    {mode === 'visual' && <VisualEditor html={normalized} onChange={setSource} />}
    {mode === 'markdown' && <>
      <textarea aria-label="Conteúdo Markdown" className="form-input" rows={8} value={markdown} onChange={(event) => setMarkdown(event.target.value)} />
      <button type="button" disabled={loading} onClick={() => prepare('import')}>Converter Markdown</button>
    </>}
    {mode === 'preview' && <div className="cms-prose article-content" dangerouslySetInnerHTML={{ __html: normalized }} />}
    <ImageUpload onImage={insertImage} />
    <p>{words} palavras · {minutes} min sugeridos</p>
    <button type="button" onClick={() => {
      const input = document.getElementById('article-readTime');
      if (input instanceof HTMLInputElement) input.value = `${minutes} min`;
    }}>Usar tempo sugerido</button>
    {status && <p role="alert">{status}</p>}
  </div>;
}
