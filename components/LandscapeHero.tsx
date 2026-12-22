'use client';

import Image from 'next/image';
import {useEffect, useState} from 'react';
import styles from './LandscapeHero.module.css';

export default function LandscapeHero() {
  const [paused, setPaused] = useState(true);
  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setPaused(preference.matches);
    sync();
    preference.addEventListener('change', sync);
    return () => preference.removeEventListener('change', sync);
  }, []);

  return (
    <div className={`${styles.hero} landscapeHero`} data-paused={paused}>
      <div className={styles.scene}>
        <Image src="/img/rebrand/andalusia-tapestry.png" alt="Illustrerat andalusiskt landskap med olivlundar, en vit by och lavendelfärgade berg i kvällsljus." fill priority sizes="100vw" />
      </div>
      <div className={styles.sunlight} aria-hidden="true" />
      <svg className={styles.birds} viewBox="0 0 60 24" fill="none" aria-hidden="true">
        <path d="M1 7q5-6 10 0 5-6 10 0M33 18q4-5 8 0 4-5 8 0" stroke="currentColor" strokeWidth="1.3" />
      </svg>
      <button type="button" className={styles.motionButton} onClick={() => setPaused(value => !value)}
        aria-label={paused ? 'Starta landskapets animation' : 'Pausa landskapets animation'} aria-pressed={!paused}>
        <span aria-hidden="true">{paused ? '▷' : 'Ⅱ'}</span>
        <span>{paused ? 'Spela' : 'Pausa'}</span>
      </button>
    </div>
  );
}
