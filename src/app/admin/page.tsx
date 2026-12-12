import { db } from '../../lib/db';
import { revalidatePath, updateTag } from 'next/cache';
import { redirect } from 'next/navigation';
import Link from 'next/link';
import { getAdminSession, loginAdmin, logoutAdmin, requireAdminSession } from '../../lib/admin-auth';
import { articleId, readArticleForm } from '../../lib/admin-article-form';
import { ARTICLE_LIST_TAG } from '../../lib/article-list';
import { Prisma } from '@prisma/client';

// Configuração de metadados para noindex/nofollow na rota admin
export const metadata = {
  title: 'Painel Administrativo — Restrito',
  robots: {
    index: false,
    follow: false,
  },
};

async function loginAction(formData: FormData) {
  'use server';
  const ok = await loginAdmin(formData.get('password'));
  redirect(ok ? '/admin' : '/admin?erro=login');
}

async function logoutAction() {
  'use server';
  await logoutAdmin();
  redirect('/admin');
}

function refreshArticles() {
  updateTag(ARTICLE_LIST_TAG);
  revalidatePath('/');
  revalidatePath('/admin');
  revalidatePath('/noticias');
  revalidatePath('/sitemap.xml');
  revalidatePath('/artigo/[slug]', 'page');
}

async function saveArticleAction(formData: FormData) {
  'use server';
  await requireAdminSession();
  const id = articleId(formData);
  if (id === null) redirect('/admin?erro=campos');

  const editQuery = id ? `&id=${encodeURIComponent(id)}` : '';
  const current = id ? await db.article.findUnique({ where: { id }, select: { slug: true } }) : null;
  if (id && !current) redirect('/admin?erro=ausente');
  const data = readArticleForm(formData, current?.slug);
  if (!data) redirect(`/admin?erro=campos${editQuery}`);

  try {
    if (id) await db.article.update({ where: { id }, data });
    else await db.article.create({ data });
  } catch (error) {
    if (error instanceof Prisma.PrismaClientKnownRequestError) {
      if (error.code === 'P2002') redirect(`/admin?erro=slug${editQuery}`);
      if (error.code === 'P2025') redirect('/admin?erro=ausente');
    }
    throw error;
  }

  refreshArticles();
  redirect('/admin');
}

async function deleteArticleAction(formData: FormData) {
  'use server';
  await requireAdminSession();
  const id = articleId(formData);
  if (!id) redirect('/admin?erro=campos');

  await db.article.deleteMany({ where: { id } });
  refreshArticles();
  redirect('/admin');
}

const articleErrors = new Map([
  ['campos', 'Revise os campos do artigo. O slug deve conter apenas caracteres válidos para a URL e a capa deve usar uma URL HTTP(S) ou um caminho do site.'],
  ['slug', 'Já existe um artigo com esse slug.'],
  ['ausente', 'O artigo selecionado não está mais disponível.'],
]);

export default async function AdminPage({ searchParams }: {
  searchParams: Promise<{ id?: string | string[]; erro?: string | string[] }>;
}) {
  const isAuthorized = await getAdminSession();
  const { id, erro } = await searchParams;
  if (!isAuthorized) {
    return (
      <div className="page" style={{ marginTop: '50px', maxWidth: '450px', margin: '100px auto', background: '#fff', padding: '40px', border: '2.5px solid var(--ink)', borderRadius: '6px' }}>
        <h1 style={{ fontFamily: 'var(--font-bebas)', fontSize: '2.5rem', marginBottom: '10px', textAlign: 'center' }}>Restrito ⚡</h1>
        <p style={{ fontSize: '0.85rem', color: 'var(--muted)', textAlign: 'center', marginBottom: '25px', fontWeight: 600 }}>Área de administração segura do Futuro Agora.</p>
        {
          erro === 'login' && <p role="alert">Não foi possível entrar. Confira a senha ou aguarde alguns minutos para tentar novamente.</p>
        }
        <form action={loginAction} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
          <div className="form-group" style={{ marginBottom: 0 }}>
            <label htmlFor="admin-password" style={{ fontWeight: 800, fontSize: '0.75rem', textTransform: 'uppercase', marginBottom: '5px', display: 'block' }}>Senha de Acesso</label>
            <input id="admin-password" type="password" name="password" autoComplete="current-password" className="form-input" placeholder="Digite a chave mestre" required />
          </div>
          <button type="submit" className="admin-btn" style={{ width: '100%', marginTop: '10px' }}>Entrar no Painel</button>
        </form>
      </div>
    );
  }

  const articles = await db.article.findMany({
    orderBy: [{ createdAt: 'desc' }, { id: 'asc' }],
    select: { id: true, category: true, title: true, published: true, views: true, shares: true },
  });

  const editId = typeof id === 'string' && id.length <= 128 && !id.includes('\0') ? id : undefined;
  let editArticle = null;
  
  if (editId) {
    editArticle = await db.article.findUnique({
      where: { id: editId },
    });
  }

  return (
    <div className="page" style={{ marginTop: '30px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '35px', gap: '20px', flexWrap: 'wrap' }}>
        <h1 style={{ fontFamily: 'var(--font-bebas)', fontSize: '2.5rem', margin: 0 }}>
          {editArticle ? 'Modo de Edição' : 'Painel Administrativo'}
        </h1>
        <form action={logoutAction} style={{ margin: 0 }}>
          <button type="submit" className="admin-btn" style={{ background: 'var(--muted)', color: '#fff', border: 'none', padding: '8px 16px', borderRadius: '4px', fontSize: '0.8rem', fontWeight: 800, cursor: 'pointer' }}>
            Sair (Logout) 🚪
          </button>
        </form>
      </div>

      <div className="two-col">
        {/* Formulário com novos campos */}
        <div className="col-main" style={{ padding: '30px', background: '#fff' }}>
          <h2 style={{ fontFamily: 'var(--font-bebas)', fontSize: '1.5rem', marginBottom: '20px' }}>
            {editArticle ? `Editando: ${editArticle.title}` : 'Novo Artigo'}
          </h2>
          
          {
            typeof erro === 'string' && articleErrors.has(erro) && <p role="alert">{articleErrors.get(erro)}</p>
          }
          <form key={editArticle?.id ?? 'novo'} action={saveArticleAction}>
            <input type="hidden" name="id" value={editArticle?.id || ''} />

            <div className="form-group">
              <label htmlFor="article-title">Título do Artigo</label>
              <input id="article-title" type="text" name="title" className="form-input" defaultValue={editArticle?.title || ''} required />
            </div>

            <div className="form-group">
              <label htmlFor="article-slug">Slug (URL amigável)</label>
              <input id="article-slug" type="text" name="slug" className="form-input" placeholder="ex: google-lanca-ia" defaultValue={editArticle?.slug || ''} required />
            </div>

            <div className="form-group">
              <label htmlFor="article-authorName">Autor do Artigo</label>
              <input id="article-authorName" type="text" name="authorName" className="form-input" placeholder="ex: Douglas Marques" defaultValue={editArticle?.authorName || 'Douglas Marques'} />
            </div>

            <div className="form-group">
              <label htmlFor="article-category">Categoria</label>
              <input id="article-category" type="text" name="category" className="form-input" placeholder="ex: Inteligência Artificial" defaultValue={editArticle?.category || ''} required />
            </div>

            <div className="form-group">
              <label htmlFor="article-emoji">Emoji de Identificação</label>
              <input id="article-emoji" type="text" name="emoji" className="form-input" placeholder="ex: 🤖" defaultValue={editArticle?.emoji || '⚡'} required />
            </div>

            <div className="form-group">
              <label htmlFor="article-imageUrl">Link da Imagem de Capa (URL)</label>
              <input id="article-imageUrl" type="text" name="imageUrl" className="form-input" placeholder="ex: https://site.com/foto.jpg" defaultValue={editArticle?.imageUrl || ''} />
            </div>

            <div className="form-group">
              <label htmlFor="article-readTime">Tempo de Leitura</label>
              <input id="article-readTime" type="text" name="readTime" className="form-input" placeholder="ex: 4 min" defaultValue={editArticle?.readTime || '3 min'} required />
            </div>

            <div className="form-group">
              <label htmlFor="article-metaDescription">Meta Descrição para o Google (SEO)</label>
              <input id="article-metaDescription" type="text" name="metaDescription" className="form-input" placeholder="Resumo de até 160 caracteres para o Google" defaultValue={editArticle?.metaDescription || ''} />
            </div>

            <div className="form-group">
              <label htmlFor="article-excerpt">Resumo / Excerpt (Exibido no site)</label>
              <input id="article-excerpt" type="text" name="excerpt" className="form-input" defaultValue={editArticle?.excerpt || ''} required />
            </div>

            <div className="form-group">
              <label htmlFor="article-content">Conteúdo Principal</label>
              <textarea id="article-content" name="content" className="form-input" rows={10} defaultValue={editArticle?.content || ''} required></textarea>
            </div>

            <div className="form-group" style={{ display: 'flex', gap: '20px', flexWrap: 'wrap' }}>
              <label className="form-checkbox">
                <input type="checkbox" name="published" defaultChecked={editArticle ? !!editArticle.published : true} /> Publicar Artigo Oficialmente (Se desmarcar, vira Rascunho)
              </label>
              <label className="form-checkbox">
                <input type="checkbox" name="isFeatured" defaultChecked={!!editArticle?.isFeatured} /> Artigo em Destaque (Principal)
              </label>
              <label className="form-checkbox">
                <input type="checkbox" name="isTrending" defaultChecked={!!editArticle?.isTrending} /> Incluir em Trending
              </label>
            </div>

            <div style={{ display: 'flex', gap: '15px', marginTop: '20px' }}>
              <button type="submit" className="admin-btn">
                {editArticle ? 'Salvar Alterações ⚡' : 'Publicar Artigo ⚡'}
              </button>
              
              {editArticle && (
                <Link href="/admin" className="admin-btn" style={{ background: '#72728a', textDecoration: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  Cancelar Edição
                </Link>
              )}
            </div>
          </form>
        </div>

        {/* Listagem com exibição de Visualizações (Views) e Status de Rascunho */}
        <div className="col-side" style={{ padding: '20px', background: 'var(--warm)' }}>
          <h2 style={{ fontFamily: 'var(--font-bebas)', fontSize: '1.5rem', marginBottom: '15px' }}>Artigos Ativos ({articles.length})</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
            {articles.map((art) => (
              <div key={art.id} style={{ borderBottom: '1px solid var(--border)', paddingBottom: '12px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontSize: '0.65rem', textTransform: 'uppercase', fontWeight: 800, color: 'var(--red)' }}>{art.category}</span>
                  
                  {/* Etiqueta de status: Rascunho ou Publicado */}
                  <span style={{ fontSize: '0.6rem', fontWeight: 800, textTransform: 'uppercase', padding: '2px 6px', borderRadius: '2px', background: art.published ? 'rgba(0,184,122,0.1)' : 'rgba(114,112,138,0.1)', color: art.published ? 'var(--green)' : 'var(--muted)' }}>
                    {art.published ? 'Publicado' : 'Rascunho'}
                  </span>
                </div>
                
                <p style={{ fontSize: '0.85rem', fontWeight: 700, margin: '2px 0 2px 0' }}>{art.title}</p>
                
                {/* Exibição das Visualizações em tempo real */}
                <p style={{ fontSize: '0.7rem', color: 'var(--muted)', fontWeight: 600, marginBottom: '8px' }}>
                  👁️ {art.views} visualizações · 📤 {art.shares} compartilhamentos
                </p>
                
                <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                  <Link href={`/admin?id=${art.id}`} className="admin-btn" style={{ background: 'var(--cyan)', color: 'var(--ink)', padding: '4px 10px', borderRadius: '4px', fontSize: '0.7rem', fontWeight: 800, textDecoration: 'none' }}>
                    Editar
                  </Link>

                  <form action={deleteArticleAction} style={{ margin: '0' }}>
                    <input type="hidden" name="id" value={art.id} />
                    <button type="submit" style={{ background: 'var(--red)', color: '#fff', border: 'none', padding: '4px 10px', borderRadius: '4px', fontSize: '0.7rem', fontWeight: 800, cursor: 'pointer' }}>
                      Excluir
                    </button>
                  </form>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
