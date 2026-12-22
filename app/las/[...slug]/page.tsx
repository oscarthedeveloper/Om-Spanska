import type {Metadata} from 'next';
import {notFound} from 'next/navigation';
import {getAllDocs, getDocBySegments} from '@/lib/content';
import LessonDocument from '@/components/study/LessonDocument';
import ReaderBridge from '@/components/study/ReaderBridge';

type Params = {slug: string[]};
function readDoc(slug: string[]) {
  const [section, ...segments] = slug;
  return section === 'docs' || section === 'mer' ? getDocBySegments(section, segments) : null;
}

export function generateStaticParams(): Params[] {
  return ['docs', 'mer'].flatMap(section => getAllDocs(section as 'docs' | 'mer')
    .map(doc => ({slug: [section, ...doc.segments]})));
}

export async function generateMetadata({params}: {params: Promise<Params>}): Promise<Metadata> {
  const doc = readDoc((await params).slug);
  return {title: doc?.title, robots: {index: false, follow: true}, alternates: {canonical: doc?.href}};
}

export default async function CompanionPage({params}: {params: Promise<Params>}) {
  const doc = readDoc((await params).slug);
  if (!doc) notFound();
  return <main className="embeddedReader"><ReaderBridge embedded /><LessonDocument doc={doc} embedded /></main>;
}
