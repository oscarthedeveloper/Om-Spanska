import LessonHeader from '@/components/edition/LessonHeader';
import LearningStepProgress from '@/components/learning/LearningStepProgress';
import TableOfContents from '@/components/TableOfContents';
import DocPager from '@/components/DocPager';
import {getDocNeighbours} from '@/lib/content';
import type {Doc} from '@/lib/types';
import LessonContent from './LessonContent';

export default function LessonDocument({doc, embedded = false}: {doc: Doc; embedded?: boolean}) {
  const neighbours = getDocNeighbours(doc.href.startsWith('/mer/') ? 'mer' : 'docs', doc.href);
  return (
    <article className="readerTheme">
      <LessonHeader doc={doc} />
      <details className="readerContents">
        <summary>På den här sidan</summary>
        <TableOfContents headings={doc.headings} headingsLattsam={doc.headingsLattsam}
          docRigorosOnly={Boolean(doc.rigoros && !doc.contentLattsam)} />
      </details>
      <LessonContent doc={doc} embedded={embedded} />
      {!embedded && (
        <>
          <div className={doc.rigoros && !doc.contentLattsam ? 'rigoros-only' : undefined}>
            <LearningStepProgress href={doc.href} lessonId={doc.id} />
          </div>
          <DocPager lattsam={neighbours.lattsam} rigoros={neighbours.rigoros} />
        </>
      )}
    </article>
  );
}
