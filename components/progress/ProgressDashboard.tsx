'use client';

import Link from 'next/link';
import { useEffect, useMemo, useState } from 'react';
import { DECKS } from '@/data/decks';
import registry from '@/data/registry.json';
import { LEARNING_STEPS } from '@/lib/learning-path';
import {
  EMPTY_LEARNING_PROGRESS,
  LEARNING_PROGRESS_EVENT,
  continueLearningWith,
  readLearningProgress,
  type LearningProgress,
} from '@/lib/learning-progress';
import { getReviewSummary } from '@/lib/repetition-queue';
import styles from './ProgressDashboard.module.css';

type VerbProgress = Record<string, { done?: string[]; missed?: string[] }>;
type GlossProgress = Record<string, { best?: number | null; missed?: string[] }>;

const VERB_PROGRESS_KEY = 'omspanska.verbdrillen.v1';
const GLOSS_PROGRESS_KEY = 'omspanska.glosdrillen.v1';

function readStoredRecord<T>(key: string): T {
  try {
    const value = JSON.parse(window.localStorage.getItem(key) ?? '{}');
    return value && typeof value === 'object' ? (value as T) : ({} as T);
  } catch {
    return {} as T;
  }
}

export default function ProgressDashboard() {
  const [learning, setLearning] = useState<LearningProgress>(EMPTY_LEARNING_PROGRESS);
  const [verbs, setVerbs] = useState<VerbProgress>({});
  const [glosses, setGlosses] = useState<GlossProgress>({});
  const [review, setReview] = useState({ due: 0, scheduled: 0, mastered: 0 });
  const [ready, setReady] = useState(false);

  useEffect(() => {
    function sync() {
      setLearning(readLearningProgress());
      setVerbs(readStoredRecord<VerbProgress>(VERB_PROGRESS_KEY));
      setGlosses(readStoredRecord<GlossProgress>(GLOSS_PROGRESS_KEY));
      setReview(getReviewSummary());
      setReady(true);
    }
    sync();
    window.addEventListener(LEARNING_PROGRESS_EVENT, sync);
    return () => window.removeEventListener(LEARNING_PROGRESS_EVENT, sync);
  }, []);

  const completedSet = useMemo(() => new Set(learning.completed), [learning.completed]);

  const readLessons = useMemo(() => {
    return registry.lessons.filter(lesson => {
      const stepMatch = LEARNING_STEPS.find(s => s.href === lesson.href);
      return (
        completedSet.has(lesson.id) ||
        (stepMatch ? completedSet.has(stepMatch.id) : false)
      );
    });
  }, [completedSet]);

  const quizzesCount = Object.keys(learning.quizResults).length;
  const verbDone = Object.values(verbs).reduce(
    (sum, v) => sum + (Array.isArray(v.done) ? v.done.length : 0),
    0
  );
  const glossDecks = Object.values(glosses).filter(
    v => typeof v.best === 'number'
  ).length;

  const nextStep = continueLearningWith(learning);
  const nextStepNumber = nextStep
    ? LEARNING_STEPS.findIndex(s => s.id === nextStep.id) + 1
    : null;

  if (!ready) {
    return (
      <main className={styles.book}>
        <p>Läser in din studiebok …</p>
      </main>
    );
  }

  return (
    <main className={styles.book}>
      <div className={styles.running}>
        <span>OM SPANSKA / PERSONLIG STUDIEBOK</span>
        <span>Läsning / Övning / Återkomst</span>
      </div>

      <div className={styles.spread}>
        <section className={styles.left}>
          <p className={styles.label}>Fältanteckningar / Din läsning</p>
          <h1>Studieboken.</h1>
          <p className={styles.intro}>
            Det du har läst. Det du har prövat. Det du vill återvända till.
          </p>
          <p className={styles.privacy}>
            Dina framsteg sparas lokalt i den här webbläsaren — inget konto
            behövs.
          </p>

          <dl className={styles.figures}>
            <div>
              <dt>Lästa genomgångar</dt>
              <dd>
                {readLessons.length}
                <small> / {registry.lessons.length} i registret</small>
              </dd>
            </div>
            <div>
              <dt>Gjorda snabbkollar</dt>
              <dd>{quizzesCount}</dd>
            </div>
            <div>
              <dt>Godkända verb i Verbdrillen</dt>
              <dd>{verbDone}</dd>
            </div>
            <div>
              <dt>Kortlekar i Glosdrillen</dt>
              <dd>
                {glossDecks}
                <small> / {DECKS.length}</small>
              </dd>
            </div>
            <div>
              <dt>I repetitionskön idag</dt>
              <dd>{review.due}</dd>
            </div>
          </dl>

          <section className={styles.next}>
            <p className={styles.label}>Nästa blad</p>
            {nextStep ? (
              <>
                <h2>
                  {String(nextStepNumber).padStart(2, '0')} / {nextStep.title}
                </h2>
                <p>{nextStep.description}</p>
                <Link href={nextStep.href}>Fortsätt läsa i lärstigen ↗</Link>
              </>
            ) : (
              <>
                <h2>Hela lärstigen är läst.</h2>
                <Link href="/grammatik#fordjupning">
                  Välj en fördjupning i grammatikan ↗
                </Link>
              </>
            )}
          </section>
        </section>

        <section className={styles.right}>
          <div className={styles.indexHeading}>
            <h2>Läsjournal</h2>
            <span>{String(readLessons.length).padStart(2, '0')} NOTERINGAR</span>
          </div>

          {readLessons.length ? (
            <ol className={styles.journal}>
              {readLessons.map(l => (
                <li key={l.id}>
                  <span>{l.id}</span>
                  <Link href={l.href}>{l.title}</Link>
                  <span>✓ Läst</span>
                </li>
              ))}
            </ol>
          ) : (
            <div className={styles.empty}>
              <span aria-hidden="true">01 —</span>
              <h3>
                Första anteckningen
                <br />
                börjar med en läsning.
              </h3>
              <p>
                Markera en genomgång som läst i grammatikan eller lärstigen, så
                förs den in här i din läsjournal.
              </p>
              <Link href={LEARNING_STEPS[0].href}>Till första steget →</Link>
            </div>
          )}

          <nav className={styles.links} aria-label="Fortsätt studera">
            <Link href="/larstig">
              <span>01</span>Hela studiekartan (Lärstigen) <span>↗</span>
            </Link>
            <Link href="/repetition">
              <span>02</span>Dagens repetition ({review.due} frågor redo){' '}
              <span>↗</span>
            </Link>
            <Link href="/ovningar">
              <span>03</span>Språkverkstadens 5 verktyg <span>↗</span>
            </Link>
            <Link href="/grammatik">
              <span>04</span>Grammatikans innehållsförteckning <span>↗</span>
            </Link>
          </nav>
        </section>
      </div>

      <footer className={styles.folio}>
        <span>OM SPANSKA / STUDIEBOKEN</span>
        <span>UPPSLAG 01 — 02</span>
      </footer>
    </main>
  );
}
