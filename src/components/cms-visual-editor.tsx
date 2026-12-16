'use client';

import { EditorContent, useEditor } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import Image from '@tiptap/extension-image';
import { TableKit } from '@tiptap/extension-table';

export default function CmsVisualEditor({ html, onChange }: { html: string; onChange: (html: string) => void }) {
  const editor = useEditor({
    extensions: [StarterKit.configure({ heading: { levels: [2, 3, 4] } }), Image, TableKit],
    content: html,
    immediatelyRender: false,
    onUpdate: ({ editor }) => onChange(editor.getHTML()),
    editorProps: { attributes: { 'aria-label': 'Editor visual da matéria' } },
  });
  if (!editor) return <p>Carregando editor…</p>;

  const editLink = () => {
    const href = window.prompt('URL do link', editor.getAttributes('link').href ?? '');
    if (href === '') editor.chain().focus().unsetLink().run();
    else if (href && (/^https?:\/\//i.test(href) || /^\/(?!\/)/.test(href))) editor.chain().focus().setLink({ href }).run();
  };

  return <>
    <div className="cms-tools" role="group" aria-label="Formatação">
      {([2, 3, 4] as const).map((level) => <button type="button" key={level} onClick={() => editor.chain().focus().toggleHeading({ level }).run()}>H{level}</button>)}
      <button type="button" onClick={() => editor.chain().focus().toggleBold().run()}>Negrito</button>
      <button type="button" onClick={() => editor.chain().focus().toggleItalic().run()}>Itálico</button>
      <button type="button" onClick={() => editor.chain().focus().toggleUnderline().run()}>Sublinhado</button>
      <button type="button" onClick={() => editor.chain().focus().toggleBulletList().run()}>Lista</button>
      <button type="button" onClick={() => editor.chain().focus().toggleOrderedList().run()}>Lista numerada</button>
      <button type="button" onClick={() => editor.chain().focus().toggleBlockquote().run()}>Citação</button>
      <button type="button" onClick={editLink}>Link</button>
      <button type="button" onClick={() => editor.chain().focus().insertTable({ rows: 3, cols: 3, withHeaderRow: true }).run()}>Tabela</button>
      <button type="button" onClick={() => editor.chain().focus().addRowAfter().run()}>Adicionar linha</button>
    </div>
    <EditorContent editor={editor} className="cms-prose article-content" />
  </>;
}
