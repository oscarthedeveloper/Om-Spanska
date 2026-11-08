import styles from './SentencePlate.module.css';

type PlateSpec = {
  fig: string;
  spanishTitle: string;
  parts: { num: string; label: string; es: string; note: string; isHighlight?: boolean }[];
  bracket: string;
  translation: string;
};

const PLATES: Record<string, PlateSpec> = {
  Y01: {
    fig: 'FIG. 01 / SPANSK ORDFÖLJD & LEDPLACERING',
    spanishTitle: 'El orden de los constituyentes',
    parts: [
      { num: '01 / Inledande led', label: 'Tidsadverbial', es: 'Mañana', note: 'Sätter tidsramen först' },
      { num: '02 / Finit verb', label: 'Predikat', es: 'compra', note: 'Verbet går före subjektet', isHighlight: true },
      { num: '03 / Subjekt', label: 'Vem som handlar', es: 'mi hermana', note: 'Följer efter verbet vid inversion' },
      { num: '04 / Objekt', label: 'Direkt objekt', es: 'un libro.', note: 'Avslutar satskärnan', isHighlight: true },
    ],
    bracket: 'FLEXIBEL ORDFÖLJD MED VERBET I CENTRUM',
    translation: 'Imorgon köper min syster en bok.',
  },
  R03: {
    fig: 'FIG. 02 / DUBBLA OBJEKTSPRONOMEN',
    spanishTitle: 'Pronombres átonos combinados',
    parts: [
      { num: '01 / Negation', label: 'Nekande partikel', es: 'No', note: 'Inleder verbklustret' },
      { num: '02 / Indirekt obj.', label: 'le/les → se', es: 'se', note: 'Mottagaren står alltid först', isHighlight: true },
      { num: '03 / Direkt obj.', label: 'lo / la / los / las', es: 'lo', note: 'Föremålet följer direkt efter', isHighlight: true },
      { num: '04 / Finit verb', label: 'Böjt verb', es: 'doy hoy.', note: 'Pronomenen står omedelbart före' },
    ],
    bracket: 'INDIREKT + DIREKT OBJEKT BILDAR EN ODELBAR ENHET',
    translation: 'Jag ger den inte till honom/henne idag.',
  },
  V03: {
    fig: 'FIG. 03 / DATIVKONSTRUKTION MED GUSTAR',
    spanishTitle: 'Construcción inversa con dativo',
    parts: [
      { num: '01 / Dativfras', label: 'A + person', es: 'A Elena', note: 'Förtydligar vem som upplever' },
      { num: '02 / Dativpronomen', label: 'Obligatoriskt', es: 'le', note: 'Krävs även när A Elena utsägs', isHighlight: true },
      { num: '03 / Verb i plural', label: 'Kongruerar bakåt', es: 'gustan', note: 'Styrs av det som gillas', isHighlight: true },
      { num: '04 / Subjekt', label: 'Grammatiskt subjekt', es: 'los libros.', note: 'Står i plural → gustan' },
    ],
    bracket: 'SUBJEKTET LIGGER SIST OCH STYR VERBETS NUMERUS',
    translation: 'Elena tycker om böckerna (eg. "För Elena behagar böckerna").',
  },
};

export default function SentencePlate({ lessonId = 'Y01' }: { lessonId?: string }) {
  const spec = PLATES[lessonId] || PLATES.Y01;

  return (
    <figure className={styles.plate}>
      <figcaption>
        <span>{spec.fig}</span>
        <span lang="es">{spec.spanishTitle}</span>
      </figcaption>
      <div className={styles.frame}>
        {spec.parts.map(p => (
          <div key={p.num} className={p.isHighlight ? styles.verb : undefined}>
            <span>{p.num}</span>
            <p lang="es">{p.es}</p>
            <small>{p.note}</small>
          </div>
        ))}
      </div>
      <div className={styles.bracket} aria-hidden="true">
        <span>{spec.bracket}</span>
      </div>
      <p className={styles.translation}>{spec.translation}</p>
    </figure>
  );
}
