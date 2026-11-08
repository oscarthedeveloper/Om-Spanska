import type {Metadata} from 'next';
import {notFound} from 'next/navigation';

import Mdx from '@/components/mdx/Mdx';
import TableOfContents from '@/components/TableOfContents';
import LearningStepProgress from '@/components/learning/LearningStepProgress';
import LessonHeader from '@/components/edition/LessonHeader';
import RigorosInterstitial from '@/components/RigorosInterstitial';
import DocPager from '@/components/DocPager';
import {getAllDocs, getDocBySegments, getDocNeighbours} from '@/lib/content';
import styles from '../../docs/[...slug]/doc.module.css';

type Params = {slug: string[]};

export function generateStaticParams(): Params[] {
  return getAllDocs('mer').map(doc => ({slug: doc.segments}));
}

export async function generateMetadata(
  {params}: {params: Promise<Params>},
): Promise<Metadata> {
  const {slug} = await params;
  const doc = getDocBySegments('mer', slug);
  if (!doc) return {};
  const title = doc.seoTitle || doc.title;
  const description = doc.seoDescription || doc.description;
  return {
    title,
    description,
    alternates: {canonical: doc.href},
    openGraph: {
      title: `${title} · Om Spanska`,
      description,
      url: doc.href,
      type: 'article',
    },
  };
}

export default async function MerPage({params}: {params: Promise<Params>}) {
  const {slug} = await params;
  const doc = getDocBySegments('mer', slug);
  if (!doc) notFound();

  const neighbours = getDocNeighbours('mer', doc.href);

  const breadcrumbsSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Hem',
        item: 'https://www.omspanska.se',
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Grammatik',
        item: 'https://www.omspanska.se/grammatik',
      },
      ...doc.categoryPath.map((part, index) => ({
        '@type': 'ListItem',
        position: 3 + index,
        name: part,
      })),
      {
        '@type': 'ListItem',
        position: 3 + doc.categoryPath.length,
        name: doc.title,
        item: `https://www.omspanska.se${doc.href}`,
      },
    ],
  };

  return (
    <div className={styles.layout}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{__html: JSON.stringify(breadcrumbsSchema)}}
      />
      <article className={styles.article}>
        <LessonHeader doc={doc} />

        {doc.contentLattsam ? (
          <>
            <div className={`${styles.content} mdxContent lattsam-only`}>
              <Mdx key={`${doc.href}-lattsam`} source={doc.contentLattsam} />
            </div>
            <div className={`${styles.content} mdxContent rigoros-only`}>
              <Mdx key={`${doc.href}-rigoros`} source={doc.content} />
            </div>
          </>
        ) : doc.rigoros ? (
          <>
            <div className="lattsam-only">
              <RigorosInterstitial title={doc.title} href={doc.href} />
            </div>
            <div className={`${styles.content} mdxContent rigoros-only`}>
              <Mdx key={doc.href} source={doc.content} />
            </div>
          </>
        ) : (
          <div className={`${styles.content} mdxContent`}>
            <Mdx key={doc.href} source={doc.content} />
          </div>
        )}

        <div className={doc.rigoros && !doc.contentLattsam ? 'rigoros-only' : undefined}>
          <LearningStepProgress href={doc.href} lessonId={doc.id} />
        </div>

        <DocPager lattsam={neighbours.lattsam} rigoros={neighbours.rigoros} />
      </article>

      <TableOfContents
        headings={doc.headings}
        headingsLattsam={doc.headingsLattsam}
        docRigorosOnly={Boolean(doc.rigoros && !doc.contentLattsam)}
      />
    </div>
  );
}
