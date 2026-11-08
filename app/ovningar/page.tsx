import type { Metadata } from 'next';
import Link from 'next/link';
import { siteConfig } from '@/site.config';
import styles from './page.module.css';

export const metadata: Metadata = {
  title: 'Språkverkstaden — övningar i spanska',
  description:
    'Välj en övning i spanska: verbböjning, tabellpussel, konstruktionsval, ordförråd eller ordföljd. Interaktiva övningsverktyg och personlig repetition.',
  alternates: { canonical: '/ovningar' },
};

export default function OvningarPage() {
  return (
    <main className={styles.page}>
      <header className={styles.header}>
        <div className={styles.running}>
          <span>OM SPANSKA / VERKSTADEN</span>
          <span>ORD / FORMER / MENINGAR</span>
        </div>
        <h1>Språkverkstaden.</h1>
        <p>
          Gör språket till ditt genom att använda det. Välj en byggsten att
          arbeta med på det rutade arbetsbladet.
        </p>
        <div className={styles.methods}>
          <div>
            <span>01</span>
            <h2>Böj & välj</h2>
            <p>
              Arbeta med verbformer, artiklar, pronomen, ser/estar, por/para och
              det ordförråd du behöver.
            </p>
          </div>
          <div>
            <span>02</span>
            <h2>Ordna & förstå</h2>
            <p>
              Flytta meningens delar och undersök hur objektspronomen,
              gustar-verb och konjunktiv hänger samman.
            </p>
          </div>
          <div>
            <span>03</span>
            <h2>Återvänd & befäst</h2>
            <p>
              Låt repetitionskön samla det du behöver träna på en gång till.
            </p>
          </div>
        </div>
      </header>

      <section className={styles.blue} aria-label="Välj övningsverktyg">
        <figure className={styles.drawing}>
          <figcaption>FIG. 01 / EN SPANSK MENING TAR FORM</figcaption>
          <div className={styles.sentence} lang="es">
            <span>
              Yo
              <small>Subjekt</small>
            </span>
            <span>
              te lo
              <small>Indir. + dir. objekt</small>
            </span>
            <span>
              quiero
              <small>Böjt hjälpverb</small>
            </span>
            <span>
              explicar.
              <small>Infinitiv</small>
            </span>
          </div>
          <div className={styles.bracket} aria-hidden="true">
            <span>PRONOMENKLUSTRET FÖREGÅR DET BÖJDA VERBET</span>
          </div>
          <p>Jag vill förklara det för dig.</p>
          <Link href="/docs/pronomen/objektspronomen-tillsammans">
            Läs om objektspronomen tillsammans (R03) ↗
          </Link>
          <span className={styles.drawingFooter}>
            PRONOMEN & VERBALKEDJA / SPANSK SYNTAX
          </span>
        </figure>

        <div className={styles.tools}>
          {siteConfig.tools.map((t, i) => (
            <Link href={t.href} key={t.id}>
              <span>{String(i + 1).padStart(2, '0')}</span>
              <div>
                <h2>
                  {t.title}
                  <span aria-hidden="true">↗</span>
                </h2>
                <p>{t.description}</p>
              </div>
            </Link>
          ))}
          <Link className={styles.repetition} href="/repetition">
            <span>↺</span>
            <div>
              <h2>
                Din repetition <span aria-hidden="true">↗</span>
              </h2>
              <p>Återvänd till frågorna som behöver en genomgång till.</p>
            </div>
          </Link>
        </div>
      </section>

      <footer className={styles.folio}>
        <Link href="/grammatik">Slå upp en regel i grammatikan ↗</Link>
        <span>OM SPANSKA / VERKTYGSÖVERSIKT</span>
      </footer>
    </main>
  );
}
