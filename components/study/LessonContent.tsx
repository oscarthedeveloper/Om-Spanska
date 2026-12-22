import Mdx from '@/components/mdx/Mdx';
import MiniQuiz from '@/components/mdx/MiniQuiz';
import RigorosInterstitial from '@/components/RigorosInterstitial';
import {LEARNING_QUIZZES} from '@/data/learning-quizzes';
import type {Doc} from '@/lib/types';

/** The same lesson content is used in the main page and the companion reader. */
export default function LessonContent({doc, embedded = false}: {doc: Doc; embedded?: boolean}) {
  const learningQuiz = doc.href.startsWith('/docs/') ? LEARNING_QUIZZES[doc.href] : undefined;
  const mdx = (source: string, key: string) => (
    <Mdx key={key} source={source} hideDrill={Boolean(learningQuiz)} embedded={embedded} />
  );

  return (
    <>
      {doc.contentLattsam ? (
        <>
          <div className="mdxContent lattsam-only">{mdx(doc.contentLattsam, `${doc.href}-lattsam`)}</div>
          <div className="mdxContent rigoros-only">{mdx(doc.content, `${doc.href}-rigoros`)}</div>
        </>
      ) : doc.rigoros ? (
        <>
          <div className="lattsam-only"><RigorosInterstitial title={doc.title} href={doc.href} /></div>
          <div className="mdxContent rigoros-only">{mdx(doc.content, doc.href)}</div>
        </>
      ) : (
        <div className="mdxContent">{mdx(doc.content, doc.href)}</div>
      )}
      {learningQuiz && (
        <div className={doc.rigoros && !doc.contentLattsam ? 'rigoros-only' : undefined}>
          <MiniQuiz key={doc.href} title={learningQuiz.title} questions={learningQuiz.questions} />
        </div>
      )}
    </>
  );
}
