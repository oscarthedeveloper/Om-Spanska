import {getAllDocs, getDocNeighbours, getOrderedDocs} from '@/lib/content';
import type {Doc} from '@/lib/types';
import {existsSync} from 'node:fs';
import path from 'node:path';
import LessonDocument from './LessonDocument';
import StudyWorkspace from './StudyWorkspace';

const PAIRS: Record<string, string> = {
  '/docs/verb/tempus/preteritum': '/docs/verb/tempus/imperfekt',
  '/docs/verb/tempus/imperfekt': '/docs/verb/tempus/preteritum',
  '/mer/ser-och-estar': '/mer/por-och-para',
};

export default function StudyPage({doc}: {doc: Doc}) {
  const order = new Map([...getOrderedDocs('docs', 'rigoros'), ...getOrderedDocs('mer', 'rigoros')]
    .map((item, index) => [item.href, index]));
  const options = [...getAllDocs('docs'), ...getAllDocs('mer')].map(d => ({
    href: d.href, title: d.title, titleLattsam: d.titleLattsam, id: d.id,
    rigorosOnly: Boolean(d.rigoros && !existsSync(path.join(process.cwd(), d.file.replace(/^content\//, 'content_lattsam/')))),
    category: d.categoryPath[0] ?? 'Mer grammatik',
  })).sort((a, b) => (order.get(a.href) ?? 999) - (order.get(b.href) ?? 999));
  const neighbours = getDocNeighbours(doc.href.startsWith('/mer/') ? 'mer' : 'docs', doc.href);
  const related = options.find(d => doc.prerequisites?.includes(d.id));
  const initial = PAIRS[doc.href] ?? related?.href ?? neighbours.lattsam.next?.href
    ?? neighbours.lattsam.previous?.href ?? options.find(d => d.href !== doc.href)?.href ?? doc.href;

  return (
    <StudyWorkspace key={doc.href} current={doc.href} currentTitle={doc.title} currentId={doc.id}
      initialCompanion={initial} options={options}>
      <LessonDocument doc={doc} />
    </StudyWorkspace>
  );
}
