'use client';

import Link from 'next/link';
import {useGrammarMode} from '@/lib/grammar-mode';
import styles from './RigorosInterstitial.module.css';

export default function RigorosInterstitial({
  title,
}: {
  title?: string;
  href?: string;
}) {
  const [, setMode] = useGrammarMode();

  return (
    <section className={styles.interstitial} aria-label="Rigoröst innehåll">
      <div className={styles.header}>
        <span className={styles.badge}>🔬 Rigoröst kapitel</span>
        {title && <h2 className={styles.title}>{title}</h2>}
      </div>

      <p className={styles.body}>
        Det här kapitlet ingår i det utökade, <strong>Rigorösa läget</strong>. Här behandlas fullständiga regelsystem, undantag och lingvistisk analys som är avgränsade från det grundläggande elevläget (Lättsam).
      </p>

      <p className={styles.body}>
        Vill du läsa den fullständiga genomgången och se alla fördjupade sidor i menyn? Slå på Rigoröst läge nedan:
      </p>

      <div className={styles.actions}>
        <button
          type="button"
          onClick={() => setMode('rigoros')}
          className={styles.switchButton}
        >
          Slå på Rigoröst läge &rarr;
        </button>

        <Link href="/grammatik" className={styles.backLink}>
          &larr; Tillbaka till Grammatiken
        </Link>
      </div>
    </section>
  );
}
