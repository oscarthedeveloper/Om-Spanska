import type {Metadata} from 'next';
import Link from 'next/link';
import {notFound} from 'next/navigation';

import Mdx from '@/components/mdx/Mdx';
import TableOfContents from '@/components/TableOfContents';
import {formatDate, getAllPosts, getPostBySlug} from '@/lib/content';
import {siteConfig} from '@/site.config';
import styles from './post.module.css';

type Params = {slug: string};

export function generateStaticParams(): Params[] {
  return getAllPosts().map(p => ({slug: p.slug}));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const {slug} = await params;
  const post = getPostBySlug(slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.description,
    alternates: {canonical: post.href},
    openGraph: {
      title: `${post.title} · ${siteConfig.name}`,
      description: post.description,
      url: post.href,
      type: 'article',
      publishedTime: post.date || undefined,
    },
  };
}

const SLUG_CONTRASTS: Record<string, [string, string]> = {
  'engelska-lanord-i-flodet': ['to larp', 'larpear'],
  'att-lata-mjukare-pa-spanska': ['no', 'no, gracias'],
  'me-gusta-me-gustan': ['me gusta', 'me gustan'],
  verbsomgustar: ['me encanta', 'me falta'],
  'ser-permanent': ['es listo', 'está listo'],
  'varfor-se-lo': ['le lo', 'se lo'],
  sambandsord: ['sin embargo', 'por lo tanto'],
  attbli: ['ponerse', 'hacerse'],
  attfå: ['recibir', 'conseguir'],
};

const LESSON_CONTRASTS: Record<string, [string, string]> = {
  V03: ['me gusta', 'me gustan'],
  E01: ['ser', 'estar'],
  R03: ['le lo', 'se lo'],
  Y03: ['sin embargo', 'por lo tanto'],
  V08: ['ponerse', 'hacerse'],
  V02: ['recibir', 'conseguir'],
};

export default async function BlogPost({params}: {params: Promise<Params>}) {
  const {slug} = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();

  const contrast =
    SLUG_CONTRASTS[post.slug] ||
    LESSON_CONTRASTS[post.mainLessonId || ''];

  return (
    <main className={styles.page}>
      <nav className={styles.running} aria-label="Brödsmulor">
        <Link href="/blog">← Språkanteckningar</Link>
        <span>Om Spanska / {post.mainLessonId || 'Journal'}</span>
        <time dateTime={post.date}>{formatDate(post.date)}</time>
      </nav>

      <header className={styles.spread}>
        <div className={styles.titlePage}>
          <p className={styles.label}>En fråga / En närmare läsning</p>
          <h1>{post.title}</h1>
          {post.description && <p className={styles.lead}>{post.description}</p>}
          <a className={styles.start} href="#texten">
            Läs anteckningen ↓
          </a>
        </div>

        <div className={styles.bluePage}>
          <span className={styles.blueMeta}>
            SPRÅKLIGA SKILLNADER / SV — ES
          </span>
          <div lang="es">
            {contrast ? (
              <>
                <span>{contrast[0]}</span>
                <i aria-hidden="true">/</i>
                <span>{contrast[1]}</span>
              </>
            ) : (
              <span>Språket i detalj.</span>
            )}
          </div>
          <span className={styles.blueFoot}>
            Se vad som skiljer. Förstå vad det betyder.
          </span>
        </div>
      </header>

      <div className={styles.reading} id="texten">
        <aside className={styles.margin}>
          <span className={styles.label}>Läsanteckning</span>
          {post.tags.length > 0 && <p>{post.tags.join(' / ')}</p>}
          <TableOfContents headings={post.headings} />
          <Link href="/blog">Alla anteckningar ↗</Link>
        </aside>

        <article className={`${styles.prose} mdxContent`}>
          <Mdx key={post.href} source={post.content} />
          <div className={styles.endnote}>
            <span>OM SPANSKA / SPRÅKANTECKNINGAR</span>
            <Link href="/blog">Till registret →</Link>
          </div>
        </article>
      </div>
    </main>
  );
}
