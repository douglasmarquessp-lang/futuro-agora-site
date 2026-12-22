import Link from 'next/link';
import type { ReactNode } from 'react';

// Moldura das páginas institucionais, com o mesmo visual de "Sobre nós" e
// "Anuncie aqui". O conteúdo é texto fixo revisado pelo editor responsável.
export function InstitutionalPage({ title, intro, children }: { title: string; intro?: ReactNode; children: ReactNode }) {
  return (
    <div className="page institutional-page" style={{ marginTop: '40px', maxWidth: '800px', background: '#fff', padding: '30px', border: '2.5px solid var(--ink)', borderRadius: '6px', marginBottom: '40px' }}>
      <Link prefetch={false} href="/" style={{ fontSize: '0.8rem', fontWeight: 800, textTransform: 'uppercase', color: 'var(--red)', textDecoration: 'none' }}>
        ← Voltar para a Home
      </Link>
      <h1 style={{ fontFamily: 'var(--font-bebas)', fontSize: '3rem', marginTop: '20px', marginBottom: '20px' }}>{title}</h1>
      <div style={{ lineHeight: '1.8', fontSize: '1.05rem', color: 'var(--ink)' }}>
        {intro && <p style={{ marginBottom: '20px', fontSize: '1.1rem', fontWeight: 600, color: 'var(--red-dark)' }}>{intro}</p>}
        {children}
      </div>
    </div>
  );
}

export function Section({ id, title, children }: { id?: string; title: string; children: ReactNode }) {
  return (
    <section id={id}>
      <h2 style={{ fontFamily: 'var(--font-bebas)', fontSize: '1.8rem', marginTop: '30px', marginBottom: '10px', borderBottom: '2px solid var(--border)', paddingBottom: '5px' }}>{title}</h2>
      {children}
    </section>
  );
}

export function P({ children }: { children: ReactNode }) {
  return <p style={{ marginBottom: '16px' }}>{children}</p>;
}

export function List({ items }: { items: ReactNode[] }) {
  return (
    <ul style={{ paddingLeft: '22px', marginBottom: '20px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
      {items.map((item, index) => <li key={index}>{item}</li>)}
    </ul>
  );
}
