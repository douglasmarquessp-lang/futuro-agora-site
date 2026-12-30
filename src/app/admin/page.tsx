import { formatShares, formatViews } from '../../lib/contagem';
import { db } from '../../lib/db';
import { revalidatePath, updateTag } from 'next/cache';
import { revalidarPaginasPublicas } from '../../lib/revalidar-publico';
import { redirect } from 'next/navigation';
import Link from 'next/link';
import { getAdminSession, loginAdmin, logoutAdmin, requireAdminSession } from '../../lib/admin-auth';
import { articleId, readArticleForm } from '../../lib/admin-article-form';
import { ARTICLE_LIST_TAG } from '../../lib/article-list';
import { CmsEditor } from '../../components/cms-editor';
import { CoverFields, SeoFields } from '../../components/cms-fields';
import { CmsDelete } from '../../components/cms-delete';
import { CmsSaveForm } from '../../components/cms-save-form';
import { ArticlePagination } from '../../components/article-pagination';
import { ARTICLE_PAGE_SIZE, pageNumber } from '../../lib/article-list';
import { getArticleCms } from '../../lib/article-cms';
import { slugFromTitle } from '../../lib/article-slug';
import { cmsHtml } from '../../lib/cms-content';
import { CATEGORIES, categoryForName, categoryValue, CATEGORY_VALUES } from '../../lib/categories';
import { Prisma } from '@prisma/client';
import { readEditorialDateForm } from '../../lib/editorial-date-form';
import { EDITORIAL_DATE_MESSAGES, formatEditorialDateTime, toEditorialInputValue } from '../../lib/editorial-dates';
import { draftFromForm, publicationBlock, readAcknowledgedWarnings, readCorrectionNote, readEditorialReviewForm, reviewIsEmpty } from '../../lib/editorial-checklist';
import { correctionNotesAvailable, getCorrectionNotes } from '../../lib/correction-notes';
import { editorialReviewAvailable, getEditorialReview } from '../../lib/editorial-review';
import { EditorialReviewFields } from '../../components/editorial-review-fields';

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
  revalidatePath('/admin');
  revalidarPaginasPublicas();
}

async function saveArticleAction(formData: FormData) {
  'use server';
  await requireAdminSession();
  const id = articleId(formData);
  if (id === null) redirect('/admin?erro=campos');

  const editQuery = id ? `&id=${encodeURIComponent(id)}` : '';
  const current = id ? await db.article.findUnique({
    where: { id }, select: { slug: true, content: true, category: true, published: true, createdAt: true, publication: { select: { publishedAt: true } } },
  }) : null;
  if (id && !current) redirect('/admin?erro=ausente');
  const slug = formData.getAll('slug');
  const title = formData.get('title');
  if (slug.length === 1 && typeof slug[0] === 'string' && !slug[0].trim() && typeof title === 'string') {
    formData.set('slug', current?.slug ?? slugFromTitle(title));
  }
  const data = readArticleForm(formData, current?.slug, current?.category);
  if (!data) redirect(`/admin?erro=campos${editQuery}`);

  const extra = Object.fromEntries(['seoTitle', 'imageAlt', 'credit', 'caption', 'tags'].map((field) => {
    const value = formData.get(field);
    return [field, typeof value === 'string' ? value.trim() : ''];
  }));
  if (Object.values(extra).some((value) => value.length > 500 || value.includes('\0'))) redirect(`/admin?erro=campos${editQuery}`);
  const tags = [...new Set(extra.tags.split(',').map((tag) => tag.trim().toLocaleLowerCase('pt-BR')).filter(Boolean))];
  if (tags.length > 12 || tags.some((tag) => tag.length > 50)) redirect(`/admin?erro=campos${editQuery}`);
  const cms = { seoTitle: extra.seoTitle || null, imageAlt: extra.imageAlt || null, credit: extra.credit || null, caption: extra.caption || null, tags };
  const review = readEditorialReviewForm(formData);
  if (!review) redirect(`/admin?erro=revisao${editQuery}`);
  // Nota pública de correção: só para matéria existente, com 10 a 2000 caracteres e com a tabela disponível.
  const correctionNote = readCorrectionNote(formData.get('correctionNote'));
  if (correctionNote === false || (correctionNote && !current)) redirect(`/admin?erro=nota${editQuery}`);
  if (correctionNote && !(await correctionNotesAvailable())) redirect(`/admin?erro=nota-indisponivel${editQuery}`);
  if (formData.get('saveDraft') === 'on') data.published = false;

  // Revisão editorial: sem a tabela (migração 20261223 não aplicada), uma revisão preenchida
  // não é aceita, para não publicar algo diferente do que o editor declarou.
  const reviewAvailable = await editorialReviewAvailable();
  if (!reviewAvailable && !reviewIsEmpty(review)) redirect(`/admin?erro=revisao-indisponivel${editQuery}`);
  // As mesmas regras do navegador, recalculadas sobre o formulário enviado.
  const block = publicationBlock({
    draft: draftFromForm(formData, current ? (current.publication?.publishedAt ?? current.createdAt) : undefined),
    publishing: data.published,
    acknowledged: readAcknowledgedWarnings(formData.get('acknowledgedWarnings')),
    reviewAvailable,
  });
  if (block) redirect(`/admin?erro=${block}${editQuery}`);
  // Despublicar ou trocar o slug de matéria no ar exige a confirmação do formulário.
  if (current?.published && (!data.published || data.slug !== current.slug) && formData.get('confirmRelevant') !== 'on') {
    redirect(`/admin?erro=confirmacao${editQuery}`);
  }
  if (data.content !== current?.content) {
    data.content = (await cmsHtml(data.content, 'legacy')).replace(/>\s*\n\s*</g, '><');
    if (!data.content.trim() || data.content.length > 250_000) redirect(`/admin?erro=campos${editQuery}`);
  }

  try {
    await db.$transaction(async (tx) => {
      const alias = await tx.articleSlugRedirect.findUnique({ where: { slug: data.slug } });
      if (alias && alias.articleId !== id) throw new Error('slug-reservado');
      if (alias) await tx.articleSlugRedirect.delete({ where: { slug: data.slug } });
      const previous = id ? await tx.article.findUniqueOrThrow({ where: { id }, select: { slug: true, published: true, publication: { select: { publishedAt: true } } } }) : null;
      const article = id ? await tx.article.update({ where: { id }, data }) : await tx.article.create({ data });
      if (previous && previous.slug !== article.slug && (previous.published || previous.publication?.publishedAt)) {
        await tx.articleSlugRedirect.create({ data: { slug: previous.slug, articleId: article.id } });
      }
      // Revisão gravada na mesma transação: se falhar, o artigo também não é salvo nem publicado.
      if (reviewAvailable) {
        const existingReview = await tx.articleEditorialReview.findUnique({ where: { articleId: article.id }, select: { articleId: true } });
        if (existingReview || !reviewIsEmpty(review)) {
          await tx.articleEditorialReview.upsert({ where: { articleId: article.id }, create: { articleId: article.id, ...review }, update: review });
        }
      }
      // Nota de correção na mesma transação; a data da nota é também a data real de atualização.
      if (correctionNote) {
        const correctedAt = new Date();
        await tx.articleCorrectionNote.create({ data: { articleId: article.id, note: correctionNote, origin: 'painel', correctedAt } });
        await tx.articleEditorialEdit.upsert({ where: { articleId: article.id }, create: { articleId: article.id, editedAt: correctedAt }, update: { editedAt: correctedAt } });
      }
      const old = await tx.articleCms.findUnique({ where: { articleId: article.id } });
      const changed = old ? Object.entries(cms).some(([key, value]) => JSON.stringify(old[key]) !== JSON.stringify(value))
        : Object.values(cms).some((value) => Array.isArray(value) ? value.length > 0 : value !== null);
      if (changed) {
        await tx.articleCms.upsert({ where: { articleId: article.id }, create: { articleId: article.id, ...cms }, update: cms });
        if (previous) {
          const editedAt = new Date();
          await tx.articleEditorialEdit.upsert({
            where: { articleId: article.id }, create: { articleId: article.id, editedAt }, update: { editedAt },
          });
        }
      }
    }, { isolationLevel: 'Serializable' });
  } catch (error) {
    if (error instanceof Error && error.message === 'slug-reservado') redirect(`/admin?erro=slug${editQuery}`);
    if (error instanceof Prisma.PrismaClientKnownRequestError) {
      if (error.code === 'P2002') redirect(`/admin?erro=slug${editQuery}`);
      if (error.code === 'P2034') redirect(`/admin?erro=concorrencia${editQuery}`);
      if (error.code === 'P2021') redirect(`/admin?erro=configuracao${editQuery}`);
      if (error.code === 'P2025') redirect('/admin?erro=ausente');
    }
    // Falha do banco durante a transação (por exemplo, ao gravar a revisão): nada foi salvo.
    if (error instanceof Prisma.PrismaClientUnknownRequestError) {
      console.error('Falha ao salvar artigo e revisão editorial', error);
      redirect(`/admin?erro=falha${editQuery}`);
    }
    throw error;
  }

  refreshArticles();
  redirect('/admin?sucesso=salvo');
}

// Registro ou correção de datas editoriais comprovadas. Não altera a linha do artigo
// (updatedAt, conteúdo, visualizações): grava ArticlePublication/ArticleEditorialEdit e a auditoria.
async function saveEditorialDatesAction(formData: FormData) {
  'use server';
  await requireAdminSession();
  const id = articleId(formData);
  if (!id) redirect('/admin?erro=campos');
  const editQuery = `&id=${encodeURIComponent(id)}`;

  try {
    const result = await db.$transaction(async (tx) => {
      const article = await tx.article.findUnique({
        where: { id },
        select: { slug: true, createdAt: true, published: true, publication: { select: { publishedAt: true } }, editorialEdit: { select: { editedAt: true } } },
      });
      if (!article) return { ok: false as const, error: 'ausente' };
      const form = readEditorialDateForm(formData, {
        createdAt: article.createdAt,
        published: article.published,
        publishedAt: article.publication?.publishedAt ?? null,
        editedAt: article.editorialEdit?.editedAt ?? null,
      });
      if (!form.ok) return form;
      for (const change of form.changes) {
        if (change.field === 'publishedAt') {
          await tx.articlePublication.upsert({
            where: { articleId: id }, create: { articleId: id, publishedAt: change.newValue }, update: { publishedAt: change.newValue },
          });
        } else if (change.newValue) {
          await tx.articleEditorialEdit.upsert({
            where: { articleId: id }, create: { articleId: id, editedAt: change.newValue }, update: { editedAt: change.newValue },
          });
        } else {
          await tx.articleEditorialEdit.deleteMany({ where: { articleId: id } });
        }
        await tx.articleDateAudit.create({ data: { articleId: id, articleSlug: article.slug, ...change, evidence: form.evidence, source: 'painel' } });
      }
      return form;
    }, { isolationLevel: 'Serializable' });
    if ('error' in result) {
      if (result.error === 'ausente') redirect('/admin?erro=ausente');
      const rule = 'rule' in result && typeof result.rule === 'number' ? `&regra=${result.rule}` : '';
      redirect(`/admin?erro=datas-${result.error}${rule}${editQuery}`);
    }
  } catch (error) {
    if (error instanceof Prisma.PrismaClientKnownRequestError) {
      if (error.code === 'P2034') redirect(`/admin?erro=concorrencia${editQuery}`);
      if (error.code === 'P2021') redirect(`/admin?erro=datas-configuracao${editQuery}`);
    }
    throw error;
  }

  refreshArticles();
  revalidatePath('/rss.xml');
  revalidatePath('/news-sitemap.xml');
  redirect(`/admin?sucesso=datas${editQuery}`);
}

async function deleteArticleAction(formData: FormData) {
  'use server';
  await requireAdminSession();
  const id = articleId(formData);
  if (!id) redirect('/admin?erro=campos');

  if (formData.get('confirmDelete') !== 'on') redirect('/admin');
  await db.article.deleteMany({ where: { id } });
  refreshArticles();
  redirect('/admin?sucesso=excluido');
}

const articleErrors = new Map([
  ['concorrencia', 'Outra edição aconteceu no mesmo momento. Reabra o artigo e tente novamente.'],
  ['configuracao', 'O banco deste ambiente precisa receber o SQL do CMS.'],
  ['campos', 'Revise os campos do artigo. O slug deve conter apenas caracteres válidos para a URL e a capa deve usar uma URL HTTP(S) ou um caminho do site.'],
  ['slug', 'Já existe um artigo com esse slug.'],
  ['ausente', 'O artigo selecionado não está mais disponível.'],
  ['confirmacao', 'Confirme a alteração: despublicar ou trocar o slug de uma matéria publicada exige confirmação.'],
  ['datas-confirmacao', 'Marque a confirmação para registrar as datas editoriais.'],
  ['datas-evidencia', 'Descreva a evidência da data (de 10 a 2.000 caracteres), por exemplo o link da campanha ou do registro original.'],
  ['datas-formato', 'Use data e hora válidas no horário de São Paulo.'],
  ['datas-sem-alteracao', 'Nenhuma data editorial foi alterada.'],
  ['datas-rascunho', 'Rascunhos nunca publicados não recebem data de publicação. Publique a matéria primeiro.'],
  ['datas-regra', 'As datas editoriais informadas são inconsistentes.'],
  ['revisao', 'Revise os campos da revisão editorial: fontes e origem da imagem devem ser URLs HTTP(S) (uma por linha, até 30) e conteúdo patrocinado exige o nome do patrocinador.'],
  ['nota', 'A nota de correção deve ter de 10 a 2000 caracteres e só pode ser registrada em artigo já existente. Nada foi salvo.'],
  ['nota-indisponivel', 'Notas de correção exigem o SQL 20261225_article_correction_note.sql neste banco. Nada foi salvo.'],
  ['falha', 'Não foi possível salvar o artigo e a revisão editorial. Nada foi alterado; tente novamente.'],
  ['revisao-indisponivel', 'A revisão editorial e a identificação de conteúdo patrocinado exigem o SQL 20261223_article_editorial_review.sql neste banco. Nada foi salvo.'],
  ['patrocinio', 'Publicação bloqueada: conteúdo pago precisa estar marcado como “Conteúdo patrocinado”, com o nome do patrocinador. Nada foi salvo.'],
  ['pendencias', 'Publicação não confirmada: há pendências do checklist editorial que não foram confirmadas. Nada foi salvo; revise e confirme antes de publicar.'],
  ['datas-configuracao', 'O banco deste ambiente precisa receber o SQL de auditoria de datas (20261222_article_date_audit.sql).'],
]);

export default async function AdminPage({ searchParams }: {
  searchParams: Promise<{ id?: string | string[]; erro?: string | string[]; regra?: string; q?: string; categoria?: string; status?: string; page?: string; sucesso?: string }>;
}) {
  const isAuthorized = await getAdminSession();
  const { id, erro, regra, q, categoria, status, page: requestedPage, sucesso } = await searchParams;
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

  const filters = {
    q: typeof q === 'string' ? q.trim().slice(0, 200) : '',
    categoria: typeof categoria === 'string' ? categoria.slice(0, 120) : '',
    status: status === 'publicado' || status === 'rascunho' ? status : '',
  };
  const where: Prisma.ArticleWhereInput = {
    ...(filters.q ? { OR: [{ title: { contains: filters.q, mode: 'insensitive' } }, { slug: { contains: filters.q, mode: 'insensitive' } }] } : {}),
    ...(filters.categoria ? { category: filters.categoria } : {}),
    ...(filters.status ? { published: filters.status === 'publicado' } : {}),
  };
  const page = pageNumber(requestedPage);
  const [articles, total, categories] = await Promise.all([
    db.article.findMany({
      where, skip: (page - 1) * ARTICLE_PAGE_SIZE, take: ARTICLE_PAGE_SIZE,
      orderBy: [{ createdAt: 'desc' }, { id: 'asc' }],
      select: { id: true, category: true, title: true, published: true, views: true, shares: true },
    }),
    db.article.count({ where }),
    db.article.findMany({ distinct: ['category'], select: { category: true }, orderBy: { category: 'asc' } }),
  ]);

  const editId = typeof id === 'string' && id.length <= 128 && !id.includes('\0') ? id : undefined;
  let editArticle = null;
  
  if (editId) {
    editArticle = await db.article.findUnique({
      where: { id: editId },
      include: { publication: { select: { publishedAt: true } }, editorialEdit: { select: { editedAt: true } } },
    });
  }

  const cms = editArticle ? await getArticleCms(editArticle.id) : null;
  // Consulta com id vazio no artigo novo: não encontra linha, mas revela se a tabela de revisão já existe.
  const editorialReview = await getEditorialReview(editArticle?.id ?? '');
  const correctionNotes = editArticle ? await getCorrectionNotes(editArticle.id) : null;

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

      <div className="two-col cms-admin">
        {/* Formulário com novos campos */}
        <div className="col-main" style={{ padding: '30px', background: '#fff' }}>
          <h2 style={{ fontFamily: 'var(--font-bebas)', fontSize: '1.5rem', marginBottom: '20px' }}>
            {editArticle ? `Editando: ${editArticle.title}` : 'Novo Artigo'}
          </h2>
          
          {
            typeof erro === 'string' && articleErrors.has(erro) && <p role="alert">{articleErrors.get(erro)}</p>
          }
          {sucesso === 'salvo' && <p role="status">Artigo salvo.</p>}
          {erro === 'datas-regra' && typeof regra === 'string' && EDITORIAL_DATE_MESSAGES[Number(regra)] && <p role="alert">{EDITORIAL_DATE_MESSAGES[Number(regra)]}</p>}
          {sucesso === 'excluido' && <p role="status">Artigo excluído.</p>}
          {sucesso === 'datas' && <p role="status">Datas editoriais registradas.</p>}
          {editArticle && <p>Registro técnico da última gravação (inclui alterações não editoriais): {formatEditorialDateTime(editArticle.updatedAt)}</p>}
          <CmsSaveForm key={editArticle?.id ?? 'novo'} action={saveArticleAction} published={!!editArticle?.published} slug={editArticle?.slug} referenceDate={(editArticle?.publication?.publishedAt ?? editArticle?.createdAt)?.toISOString()}>
            <input type="hidden" name="id" value={editArticle?.id || ''} />
            <SeoFields initial={{ title: editArticle?.title, slug: editArticle?.slug, seoTitle: cms?.seoTitle, description: editArticle?.metaDescription }} />



            <div className="form-group">
              <label htmlFor="article-authorName">Autor do Artigo</label>
              <input id="article-authorName" type="text" name="authorName" className="form-input" placeholder="ex: Douglas Marques" defaultValue={editArticle?.authorName || 'Douglas Marques'} />
            </div>

            <div className="form-group">
              <label htmlFor="article-category">Categoria</label>
              <select id="article-category" name="category" className="form-input" defaultValue={editArticle?.category ?? ''} required aria-describedby="article-category-help">
                <option value="" disabled>Selecione a categoria</option>
                {editArticle && !CATEGORY_VALUES.includes(editArticle.category) && (
                  <option value={editArticle.category}>
                    {`Manter a grafia atual: “${editArticle.category.trim()}”`}{categoryForName(editArticle.category) ? ` (exibida em ${categoryForName(editArticle.category).name})` : ' (fora das categorias permanentes)'}
                  </option>
                )}
                {CATEGORIES.map((category) => (
                  <option key={category.slug} value={categoryValue(category)}>{category.emoji} {category.name}</option>
                ))}
              </select>
              <p id="article-category-help" style={{ fontSize: '0.75rem', color: 'var(--muted)', marginTop: '4px' }}>
                Matérias antigas mantêm a grafia gravada até que outra categoria seja escolhida.
              </p>
            </div>

            <div className="form-group">
              <label htmlFor="article-emoji">Emoji de Identificação</label>
              <input id="article-emoji" type="text" name="emoji" className="form-input" placeholder="ex: 🤖" defaultValue={editArticle?.emoji || '⚡'} required />
            </div>


            <div className="form-group">
              <label htmlFor="article-readTime">Tempo de Leitura</label>
              <input id="article-readTime" type="text" name="readTime" className="form-input" placeholder="ex: 4 min" defaultValue={editArticle?.readTime || '3 min'} required />
            </div>


            <div className="form-group">
              <label htmlFor="article-excerpt">Resumo / Excerpt (Exibido no site)</label>
              <input id="article-excerpt" type="text" name="excerpt" className="form-input" defaultValue={editArticle?.excerpt || ''} required />
            </div>


            <CoverFields initial={{ url: editArticle?.imageUrl, alt: cms?.imageAlt, credit: cms?.credit, caption: cms?.caption }} />
            <div className="form-group"><label htmlFor="article-tags">Tags separadas por vírgula</label>
              <input id="article-tags" className="form-input" name="tags" defaultValue={cms?.tags.join(', ')} maxLength={500} />
            </div>
            <CmsEditor initial={editArticle?.content ?? ''} />
            <EditorialReviewFields available={editorialReview.available} initial={editorialReview.review} />
            {editArticle && correctionNotes && (
              <fieldset className="form-group correction-notes" disabled={!correctionNotes.available} style={{ border: '2px solid var(--border)', padding: '15px', borderRadius: '4px' }}>
                <legend style={{ fontWeight: 800 }}>Nota de correção pública</legend>
                {!correctionNotes.available && (
                  <p role="note" style={{ fontSize: '0.8rem', color: 'var(--muted)' }}>
                    Indisponível neste ambiente até a aplicação do SQL 20261225_article_correction_note.sql. O artigo pode ser salvo normalmente.
                  </p>
                )}
                {correctionNotes.notes.length > 0 && (
                  <ul style={{ fontSize: '0.8rem' }}>
                    {correctionNotes.notes.map((item) => <li key={String(item.id)}>{formatEditorialDateTime(item.correctedAt)}: {item.note}</li>)}
                  </ul>
                )}
                <label htmlFor="correction-note">Nova nota (exibida ao fim do artigo, com a data de hoje)</label>
                <textarea id="correction-note" name="correctionNote" className="form-input" rows={2} maxLength={2000}
                  placeholder="Ex.: Correção: a versão anterior informava 530 cv; o modelo tem 510 cv." />
              </fieldset>
            )}
            <div className="form-group" style={{ display: 'flex', gap: '20px', flexWrap: 'wrap' }}>
              <label className="form-checkbox">
                <input type="checkbox" name="published" defaultChecked={editArticle ? !!editArticle.published : true} /> Publicar Artigo Oficialmente (Se desmarcar, vira Rascunho)
              </label>
              <label className="form-checkbox">
                <input type="checkbox" name="isFeatured" defaultChecked={!!editArticle?.isFeatured} /> Artigo em Destaque (Principal)
              </label>
              <label className="form-checkbox">
                <input type="checkbox" name="isTrending" defaultChecked={!!editArticle?.isTrending} /> Priorizar no Trending em caso de empate de visualizações
              </label>
            </div>

            <div style={{ display: 'flex', gap: '15px', marginTop: '20px' }}>
              <button type="submit" className="admin-btn">
                {editArticle ? 'Salvar Alterações ⚡' : 'Publicar Artigo ⚡'}
              </button>
              
              <button type="submit" className="admin-btn" name="saveDraft" value="on">Salvar rascunho</button>
              {editArticle && (
                <Link href="/admin" className="admin-btn" style={{ background: '#72728a', textDecoration: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  Cancelar Edição
                </Link>
              )}
            </div>
          </CmsSaveForm>
          {editArticle && (
            <section aria-labelledby="editorial-dates-title" style={{ marginTop: '40px', borderTop: '2px solid var(--border)', paddingTop: '20px' }}>
              <h2 id="editorial-dates-title" style={{ fontFamily: 'var(--font-bebas)', fontSize: '1.5rem', marginBottom: '10px' }}>Datas editoriais</h2>
              <dl style={{ fontSize: '0.85rem', marginBottom: '15px' }}>
                <dt>Cadastro no sistema</dt><dd>{formatEditorialDateTime(editArticle.createdAt)}</dd>
                <dt>Publicação</dt><dd>{editArticle.publication?.publishedAt ? formatEditorialDateTime(editArticle.publication.publishedAt) : 'Não confirmada'}</dd>
                <dt>Atualização editorial</dt><dd>{editArticle.editorialEdit?.editedAt ? formatEditorialDateTime(editArticle.editorialEdit.editedAt) : 'Nenhuma registrada'}</dd>
              </dl>
              <p style={{ fontSize: '0.75rem', color: 'var(--muted)', marginBottom: '15px' }}>
                Registre somente datas comprovadas, no horário de São Paulo. A data de cadastro não equivale à publicação.
                Visualizações e compartilhamentos não alteram estas datas. Cada correção fica registrada com a evidência informada.
              </p>
              <form key={`datas-${editArticle.id}`} action={saveEditorialDatesAction}>
                <input type="hidden" name="id" value={editArticle.id} />
                <div className="form-group">
                  <label htmlFor="editorial-publishedAt">Data de publicação (horário de São Paulo)</label>
                  <input id="editorial-publishedAt" type="datetime-local" name="publishedAt" className="form-input" defaultValue={toEditorialInputValue(editArticle.publication?.publishedAt)} />
                </div>
                <div className="form-group">
                  <label htmlFor="editorial-editedAt">Data da atualização editorial (horário de São Paulo)</label>
                  <input id="editorial-editedAt" type="datetime-local" name="editedAt" className="form-input" defaultValue={toEditorialInputValue(editArticle.editorialEdit?.editedAt)} />
                </div>
                <label className="form-checkbox"><input type="checkbox" name="removeEditedAt" /> Remover a data de atualização editorial</label>
                <div className="form-group">
                  <label htmlFor="editorial-evidence">Evidência da data</label>
                  <textarea id="editorial-evidence" name="evidence" className="form-input" minLength={10} maxLength={2000} required rows={3} placeholder="ex: campanha da newsletter enviada em…, publicação original em…, registro do Search Console…" />
                </div>
                <label className="form-checkbox"><input type="checkbox" name="confirmDates" required /> Confirmo que as datas informadas são comprovadas pela evidência acima</label>
                <button type="submit" className="admin-btn" style={{ marginTop: '15px' }}>Registrar datas editoriais</button>
              </form>
            </section>
          )}
        </div>

        {/* Listagem com exibição de Visualizações (Views) e Status de Rascunho */}
        <div className="col-side" style={{ padding: '20px', background: 'var(--warm)' }}>
          <h2 style={{ fontFamily: 'var(--font-bebas)', fontSize: '1.5rem', marginBottom: '15px' }}>Artigos Ativos ({total})</h2>
          <form action="/admin" method="get" className="cms-filter">
            <input type="search" name="q" aria-label="Buscar artigos" placeholder="Título ou slug" defaultValue={filters.q} />
            <select name="categoria" aria-label="Filtrar por categoria" defaultValue={filters.categoria}>
              <option value="">Todas as categorias</option>
              {categories.map(({ category }) => <option key={category}>{category}</option>)}
            </select>
            <select name="status" aria-label="Status" defaultValue={filters.status}>
              <option value="">Todos os status</option><option value="publicado">Publicados</option><option value="rascunho">Rascunhos</option>
            </select>
            <button className="admin-btn">Filtrar</button>
          </form>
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
                  👁️ {formatViews(art.views)} · 📤 {formatShares(art.shares)}
                </p>
                
                <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                  <Link href={`/admin?id=${art.id}`} className="admin-btn" style={{ background: 'var(--cyan)', color: 'var(--ink)', padding: '4px 10px', borderRadius: '4px', fontSize: '0.7rem', fontWeight: 800, textDecoration: 'none' }}>
                    Editar
                  </Link>

                  <CmsDelete action={deleteArticleAction}>
                    <input type="hidden" name="id" value={art.id} />
                    <button type="submit" style={{ background: 'var(--red)', color: '#fff', border: 'none', padding: '4px 10px', borderRadius: '4px', fontSize: '0.7rem', fontWeight: 800, cursor: 'pointer' }}>
                      Excluir
                    </button>
                  </CmsDelete>
                </div>
              </div>
            ))}
          </div>
          <ArticlePagination path="/admin" page={page} total={total} filters={filters} />
        </div>
      </div>
    </div>
  );
}
