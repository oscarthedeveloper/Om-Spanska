'use client';

import Link from 'next/link';
import { useEffect, useMemo, useState } from 'react';
import registry from '@/data/registry.json';
import { LEARNING_PATH, LEARNING_STEPS } from '@/lib/learning-path';
import {
  EMPTY_LEARNING_PROGRESS,
  LEARNING_PROGRESS_EVENT,
  continueLearningWith,
  readLearningProgress,
  writeLearningProgress,
  type LearningProgress,
} from '@/lib/learning-progress';
import styles from './LearningPath.module.css';

export default function LearningPath() {
  const [progress, setProgress] = useState<LearningProgress>(EMPTY_LEARNING_PROGRESS);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setProgress(readLearningProgress());
    setReady(true);

    function syncProgress(event: Event) {
      const detail = (event as CustomEvent<LearningProgress>).detail;
      setProgress(detail ?? readLearningProgress());
    }

    window.addEventListener(LEARNING_PROGRESS_EVENT, syncProgress);
    return () => window.removeEventListener(LEARNING_PROGRESS_EVENT, syncProgress);
  }, []);

  const completed = new Set(progress.completed);
  const continueStep = useMemo(() => continueLearningWith(progress), [progress]);
  const completedCount = LEARNING_STEPS.filter(step => completed.has(step.id)).length;
  const percent = Math.round((completedCount / LEARNING_STEPS.length) * 100);

  function rememberVisit(href: string) {
    const next = { ...progress, lastVisited: href };
    setProgress(next);
    writeLearningProgress(next);
  }

  return (
    <main className={styles.page}>
      <header className={styles.header}>
        <div>
          <p className={styles.label}>OM SPANSKA / STUDIEKARTA</p>
          <h1>Lärstigen.</h1>
          <p>
            Från språkets första ljud till självständigt meningsbygge — ett steg
            i taget på det rutade bladet.
          </p>
        </div>
        <dl>
          <div>
            <dt>Omfattning</dt>
            <dd>
              {LEARNING_STEPS.length} steg / {LEARNING_PATH.length} faser
            </dd>
          </div>
          <div>
            <dt>Din läsning</dt>
            <dd>
              {ready
                ? `${completedCount} av ${LEARNING_STEPS.length} steg · ${percent}%`
                : '–'}
            </dd>
          </div>
          <div>
            <dt>Studieform</dt>
            <dd>I egen takt · sparas lokalt</dd>
          </div>
        </dl>
      </header>

      <div className={styles.mapLayout}>
        <div className={styles.map}>
          <div className={styles.origin}>
            <span>START</span>
            <p>En väg in i grammatiken</p>
          </div>

          {LEARNING_PATH.map((phase, i) => (
            <section id={phase.id} key={phase.id} className={styles.phase}>
              <header className={styles.phaseHeader}>
                <span className={styles.phaseNumber}>
                  0{i + 1} / FAS
                </span>
                <h2>{phase.title}</h2>
                <p>{phase.description}</p>
                <span className={styles.phaseCount}>
                  {phase.steps.filter(s => completed.has(s.id)).length} /{' '}
                  {phase.steps.length} lästa
                </span>
              </header>

              <ol className={styles.branch}>
                {phase.steps.map(step => {
                  const stepNumber =
                    LEARNING_STEPS.findIndex(item => item.id === step.id) + 1;
                  const regLesson = registry.lessons.find(
                    l => l.href === step.href
                  );
                  const code = regLesson?.id || step.id.toUpperCase();
                  const level = regLesson?.suggestedLevel || 'A1–A2';
                  const read =
                    completed.has(step.id) ||
                    (regLesson ? completed.has(regLesson.id) : false);
                  const quizResult = progress.quizResults[step.id];
                  const passed =
                    quizResult && quizResult.best >= Math.ceil(quizResult.total * 0.7);
                  const isCurrent = ready && continueStep?.id === step.id;

                  return (
                    <li key={step.id}>
                      <Link
                        href={step.href}
                        className={`${styles.node} ${read ? styles.read : ''} ${
                          isCurrent ? styles.current : ''
                        }`}
                        onClick={() => rememberVisit(step.href)}
                      >
                        <div className={styles.nodeMeta}>
                          <span>STEG {String(stepNumber).padStart(2, '0')}</span>
                          <span>{level}</span>
                        </div>
                        <h3>{step.title}</h3>
                        <p className={styles.nodeDesc}>{step.description}</p>
                        <div className={styles.nodeFoot}>
                          <span>{step.time}</span>
                          <span>
                            {read ? '✓ Läst' : code}
                            {passed ? ' · Övning klar' : ''}
                          </span>
                        </div>
                      </Link>
                    </li>
                  );
                })}
              </ol>
            </section>
          ))}

          <div className={styles.destination}>
            <span>FORTSÄTT UTFORSKA</span>
            <Link href="/grammatik#fordjupning">
              Till fördjupningen och hela grammatikan ↗
            </Link>
          </div>
        </div>

        <aside className={styles.legend}>
          <p className={styles.label}>Så läser du kartan</p>
          <p>
            Faserna bygger vidare på varandra. Läs stegen i nummerordning och
            återvänd när du behöver.
          </p>
          <div className={styles.key}>
            <span>01</span> Inte markerad som läst
          </div>
          <div className={styles.key}>
            <span className={styles.keyRead}>✓</span> Läst genomgång
          </div>

          <nav aria-label="Hoppa till fas">
            {LEARNING_PATH.map((phase, i) => (
              <a key={phase.id} href={`#${phase.id}`}>
                <span>0{i + 1}</span>
                {phase.title}
              </a>
            ))}
          </nav>

          {ready && continueStep && (
            <Link
              href={continueStep.href}
              className={styles.continueCta}
              onClick={() => rememberVisit(continueStep.href)}
            >
              Fortsätt: {continueStep.title} →
            </Link>
          )}

          <Link className={styles.progress} href="/framsteg">
            Öppna din studiebok ↗
          </Link>
        </aside>
      </div>

      <footer className={styles.folio}>
        <span>OM SPANSKA / LÄRSTIGEN</span>
        <span>Studiekarta / 01</span>
      </footer>
    </main>
  );
}
