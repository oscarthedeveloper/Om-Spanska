'use client';

import Link from 'next/link';
import {useEffect, useState} from 'react';
import {LEARNING_STEPS, getLearningStep, getNextLearningStep} from '@/lib/learning-path';
import {
  EMPTY_LEARNING_PROGRESS,
  LEARNING_PROGRESS_EVENT,
  readLearningProgress,
  writeLearningProgress,
  type LearningProgress,
} from '@/lib/learning-progress';
import styles from './LearningStepProgress.module.css';

export default function LearningStepProgress({
  href,
  lessonId,
}: {
  href: string;
  lessonId?: string;
}) {
  const step = getLearningStep(href);
  const nextStep = getNextLearningStep(href);
  const [progress, setProgress] = useState<LearningProgress>(EMPTY_LEARNING_PROGRESS);
  const [ready, setReady] = useState(false);

  const trackKey = step?.id ?? lessonId ?? href;

  useEffect(() => {
    const stored = readLearningProgress();
    const next = step ? {...stored, lastVisited: href} : stored;
    setProgress(next);
    if (step) writeLearningProgress(next);
    setReady(true);

    function syncProgress(event: Event) {
      const detail = (event as CustomEvent<LearningProgress>).detail;
      setProgress(detail ?? readLearningProgress());
    }

    window.addEventListener(LEARNING_PROGRESS_EVENT, syncProgress);
    return () => window.removeEventListener(LEARNING_PROGRESS_EVENT, syncProgress);
  }, [href, step]);

  const number = step ? LEARNING_STEPS.findIndex(item => item.id === step.id) + 1 : null;
  const isDone =
    progress.completed.includes(trackKey) ||
    (lessonId ? progress.completed.includes(lessonId) : false);

  function toggleComplete() {
    const keysToToggle = new Set([trackKey, ...(lessonId ? [lessonId] : [])]);
    const completed = isDone
      ? progress.completed.filter(id => !keysToToggle.has(id))
      : Array.from(new Set([...progress.completed, ...keysToToggle]));

    const next: LearningProgress = {
      ...progress,
      completed,
      lastVisited: step ? (!isDone && nextStep ? nextStep.href : href) : progress.lastVisited,
    };
    setProgress(next);
    writeLearningProgress(next);
  }

  return (
    <aside className={styles.card} aria-label="Lässtatus">
      <div className={styles.copy}>
        <p className="eyebrow">
          {step && number
            ? `Lärstigen · Steg ${number} av ${LEARNING_STEPS.length}`
            : `Läsjournal · Genomgång ${lessonId || ''}`}
        </p>
        <h2>{isDone ? '✓ Du har markerat genomgången som läst.' : 'Klar med genomgången?'}</h2>
        <p>
          {isDone
            ? 'Din läsning är noterad i din personliga studiebok i den här webbläsaren.'
            : 'Markera när du har läst genomgången så förs den in i din läsjournal i studieboken.'}
        </p>
      </div>
      <div className={styles.actions}>
        <button
          type="button"
          className={`pillButton ${isDone ? 'pillButton--secondary' : 'pillButton--primary'}`}
          onClick={toggleComplete}
          disabled={!ready}>
          {isDone ? 'Ångra markering' : 'Markera som läst'}
        </button>
        {isDone && nextStep && (
          <Link href={nextStep.href} className={styles.nextLink}>
            Nästa i lärstigen: {nextStep.title} →
          </Link>
        )}
        {isDone && !nextStep && (
          <Link href="/framsteg" className={styles.nextLink}>
            Öppna studieboken →
          </Link>
        )}
      </div>
    </aside>
  );
}
