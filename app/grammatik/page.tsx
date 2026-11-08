import type { Metadata } from 'next';
import Link from 'next/link';
import { getAllDocs, getRegistryCategories, getRegistryLessons } from '@/lib/content';
import GrammarDirectory from '@/components/GrammarDirectory';
import styles from './page.module.css';

export const metadata: Metadata = {
  title: 'Grammatikan — fullständig innehållsförteckning',
  description:
    'Innehållsförteckning till Om Spanskas grammatika: 205 genomgångar, ordnade efter ämne från uttal och formlära till konjunktiv, syntax och fördjupning.',
  alternates: { canonical: '/grammatik' },
};

const comparisons = [
  {
    href: '/docs/verb/tempus/preteritum-eller-imperfekt',
    id: 'T04',
    label: 'Preteritum eller imperfekt?',
    description: 'Samma dåtid, olika perspektiv: avslutad händelse mot bakgrund och vana.',
  },
  {
    href: '/mer/ser-och-estar',
    id: 'E01',
    label: 'Ser eller estar?',
    description: 'Identitet, ursprung och egenskaper mot plats, resultat och tillfälligt tillstånd.',
  },
  {
    href: '/mer/por-och-para',
    id: 'E02',
    label: 'Por eller para?',
    description: 'Orsak, väg och medel (por) mot mål, mottagare och tidsgräns (para).',
  },
  {
    href: '/docs/pronomen/objektspronomen-tillsammans',
    id: 'R03',
    label: 'Le, lo eller se lo?',
    description: 'Hur indirekt och direkt objekt kombineras framför verbet.',
  },
];

const questions = [
  { href: '/blog/me-gusta-me-gustan', label: 'Varför me gusta men me gustan?' },
  { href: '/blog/varfor-se-lo', label: 'Varför blir le lo till se lo?' },
  { href: '/blog/ser-permanent', label: 'Varför räcker inte ”ser är permanent”?' },
  { href: '/blog/attbli', label: 'Hur säger man att bli på spanska?' },
  { href: '/blog/attfå', label: 'Hur säger man att få på spanska?' },
  { href: '/blog/sambandsord', label: 'Hur binder man ihop resonemang med sambandsord?' },
];

export default function GrammarPage() {
  const docs = [...getAllDocs('docs'), ...getAllDocs('mer')];
  const registry = getRegistryLessons();
  const categories = getRegistryCategories();

  return (
    <main className={styles.page}>
      <header className={styles.header}>
        <p>
          OM SPANSKA
          <br />
          INNEHÅLL / REGISTER
        </p>
        <div>
          <h1>Grammatikan.</h1>
          <p>
            Från första ljudet till språkets finaste nyanser.
            <br />
            {docs.length} genomgångar, ordnade efter ämnesområde och kod.
          </p>
        </div>
        <span className={styles.edition}>
          I — III
          <br />
          SV / ES
        </span>
      </header>

      <nav className={styles.jump} aria-label="Hoppa till ämnesområde">
        {categories
          .filter(c => c.id !== 'E' && c.id !== 'X')
          .map(c => (
            <Link href={`#kat-${c.id}`} key={c.id}>
              {c.title}
            </Link>
          ))}
        <Link href="#fordjupning">Mer grammatik ↓</Link>
        <Link href="#avancerad-fordjupning">Lingvistisk fördjupning (Rigorös) ↓</Link>
        <Link href="#jamfor">Jämförelser ↓</Link>
      </nav>

      <GrammarDirectory docs={docs} registry={registry} categories={categories} />

      <div className={styles.volume} id="jamfor">
        <span>DEL IV</span>
        <h2>Jämförelser & språkliga frågor</h2>
        <span>{comparisons.length + questions.length} uppslag</span>
      </div>

      <section className={styles.chapter} aria-labelledby="jamfor-rubrik">
        <header>
          <span>12</span>
          <h3 id="jamfor-rubrik">När två former liknar varandra</h3>
        </header>
        <div className={styles.comparisonGrid}>
          {comparisons.map((item, i) => (
            <Link className={styles.card} href={item.href} key={item.href}>
              <span className="eyebrow">
                JÄMFÖRELSE {String(i + 1).padStart(2, '0')} · {item.id}
              </span>
              <h4>{item.label}</h4>
              <p>{item.description}</p>
              <span>Öppna uppslaget ↗</span>
            </Link>
          ))}
        </div>
      </section>

      <section className={styles.chapter} aria-labelledby="fragor-rubrik">
        <header>
          <span>13</span>
          <h3 id="fragor-rubrik">Antecknat i marginalen</h3>
        </header>
        <ol className={styles.lessons}>
          {questions.map((item, idx) => (
            <li key={item.href}>
              <Link href={item.href}>
                <span className={styles.lessonName}>{item.label}</span>
                <span className={styles.dots} aria-hidden="true" />
                <span className={styles.level}>ESSÄ</span>
                <span className={styles.folio}>B0{idx + 1}</span>
              </Link>
            </li>
          ))}
        </ol>
      </section>

      <footer className={styles.foot}>
        <span>OM SPANSKA / GRAMMATIKAN</span>
        <Link href="/larstig">
          Vill du läsa i rekommenderad ordning? Följ lärstigen →
        </Link>
      </footer>
    </main>
  );
}
