import type {Metadata} from 'next';
import {notFound} from 'next/navigation';
import {getAllDocs, getDocBySegments} from '@/lib/content';
import StudyPage from '@/components/study/StudyPage';

type Params = {slug: string[]};

export function generateStaticParams(): Params[] {
  return getAllDocs('docs').map(doc => ({slug: doc.segments}));
}

export async function generateMetadata(
  {params}: {params: Promise<Params>},
): Promise<Metadata> {
  const {slug} = await params;
  const doc = getDocBySegments('docs', slug);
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

export default async function DocPage({params}: {params: Promise<Params>}) {
  const {slug} = await params;
  const doc = getDocBySegments('docs', slug);
  if (!doc) notFound();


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
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify(breadcrumbsSchema)}} />
      <StudyPage doc={doc} />
    </>
  );
}
