export type TablePuzzle = {
  id: string;
  title: string;
  rows?: string[];
  columns: string[];
  answers: string[][];
  lemma?: string;
  note?: string;
  group?: string;
  disabledColumns?: number[];
  alternatives?: Record<string, string[]>;
  href: string;
};

export const DEFAULT_ROWS = ['Singular', 'Plural'];

export const TABLE_PUZZLES: TablePuzzle[] = [
  // ── 1. ARTIKLAR & SAMMANDRAGNINGAR ─────────────────────────────────────────
  {
    id: 'bestamd-artikel',
    title: 'Bestämd artikel',
    group: 'artiklar',
    rows: ['Maskulinum', 'Femininum', 'Neutrum (framför adjektiv)'],
    columns: ['Singular', 'Plural'],
    href: '/docs/substantiv/artiklar',
    note: 'Neutrala "lo" används framför adjektiv för att bilda abstrakta uttryck (lo bueno = det goda) och saknar pluralform.',
    answers: [
      ['el', 'los'],
      ['la', 'las'],
      ['lo', '–'],
    ],
  },
  {
    id: 'obestamd-artikel',
    title: 'Obestämd artikel',
    group: 'artiklar',
    rows: ['Maskulinum', 'Femininum'],
    columns: ['Singular', 'Plural ("några / ett par")'],
    href: '/docs/substantiv/artiklar',
    note: 'I plural betyder unos och unas "några", "ett par" eller "ungefär".',
    answers: [
      ['un', 'unos'],
      ['una', 'unas'],
    ],
  },
  {
    id: 'sammandragningar',
    title: 'Preposition + bestämd artikel (a & de)',
    group: 'sammandragningar',
    rows: ['a + artikel', 'de + artikel'],
    columns: ['Mask. sg.', 'Fem. sg.', 'Mask. pl.', 'Fem. pl.'],
    href: '/docs/substantiv/artiklar',
    note: 'Prepositionerna a och de smälter ihop med maskulina el till al respektive del. Övriga artiklar skrivs isär.',
    answers: [
      ['al', 'a la', 'a los', 'a las'],
      ['del', 'de la', 'de los', 'de las'],
    ],
  },

  // ── 2. PERSONLIGA PRONOMEN ─────────────────────────────────────────────────
  {
    id: 'pron-singular',
    title: 'Personliga pronomen — singular',
    group: 'personliga',
    rows: ['1:a person (jag)', '2:a person (du)', '3:e person mask. (han/den)', '3:e person fem. (hon/den)', 'Artigt tilltal (Ni)'],
    columns: ['Subjekt', 'Direkt objekt (ack.)', 'Indirekt objekt (dat.)', 'Efter preposition'],
    href: '/docs/pronomen/personliga',
    note: 'Efter preposition (t.ex. para, sin, de) används mí och ti i 1:a och 2:a person singular (med accent på mí!).',
    answers: [
      ['yo', 'me', 'me', 'mí'],
      ['tú', 'te', 'te', 'ti'],
      ['él', 'lo', 'le', 'él'],
      ['ella', 'la', 'le', 'ella'],
      ['usted', 'lo', 'le', 'usted'],
    ],
    alternatives: {
      '2-1': ['le'],
      '4-1': ['la', 'le'],
    },
  },
  {
    id: 'pron-plural',
    title: 'Personliga pronomen — plural',
    group: 'personliga',
    rows: ['1:a person (vi)', '2:a person (ni, Spanien)', '3:e person mask. (de)', '3:e person fem. (de)', 'Artigt / LA (ni/Ni)'],
    columns: ['Subjekt', 'Direkt objekt (ack.)', 'Indirekt objekt (dat.)', 'Efter preposition'],
    href: '/docs/pronomen/personliga',
    note: 'I plural sammanfaller subjektsformen med formen efter preposition.',
    answers: [
      ['nosotros', 'nos', 'nos', 'nosotros'],
      ['vosotros', 'os', 'os', 'vosotros'],
      ['ellos', 'los', 'les', 'ellos'],
      ['ellas', 'las', 'les', 'ellas'],
      ['ustedes', 'los', 'les', 'ustedes'],
    ],
    alternatives: {
      '0-0': ['nosotras'],
      '0-3': ['nosotras'],
      '1-0': ['vosotras'],
      '1-3': ['vosotras'],
      '4-1': ['las'],
    },
  },
  {
    id: 'pron-reflexiva-con',
    title: 'Reflexiva pronomen & former med con',
    group: 'reflexiva',
    rows: ['1:a sg. (yo)', '2:a sg. (tú)', '3:e sg./pl. (él/ella/ellos)', '1:a pl. (nosotros)', '2:a pl. (vosotros)'],
    columns: ['Reflexivt pronomen', 'Efter vanlig preposition', 'Sammansmält med "con"'],
    href: '/docs/pronomen/reflexiva',
    note: 'Med prepositionen con bildar mí, ti och sí specialformerna conmigo, contigo och consigo.',
    answers: [
      ['me', 'mí', 'conmigo'],
      ['te', 'ti', 'contigo'],
      ['se', 'sí', 'consigo'],
      ['nos', 'nosotros', 'con nosotros'],
      ['os', 'vosotros', 'con vosotros'],
    ],
  },

  // ── 3. KOMBINERADE OBJEKTSPRONOMEN ─────────────────────────────────────────
  {
    id: 'komb-objekt',
    title: 'Dubbla objektspronomen (indirekt + direkt)',
    group: 'kombinerade',
    rows: ['Till mig (me)', 'Till dig (te)', 'Till honom/henne/Er (le → se)', 'Till oss (nos)', 'Till er (os)', 'Till dem/Er (les → se)'],
    columns: ['+ lo (den/det m.)', '+ la (den/det f.)', '+ los (dem m.)', '+ las (dem f.)'],
    href: '/docs/pronomen/objektspronomen-tillsammans',
    note: 'Indirekt objekt står alltid före direkt objekt. Framför lo/la/los/las byts både le och les ut mot se!',
    answers: [
      ['me lo', 'me la', 'me los', 'me las'],
      ['te lo', 'te la', 'te los', 'te las'],
      ['se lo', 'se la', 'se los', 'se las'],
      ['nos lo', 'nos la', 'nos los', 'nos las'],
      ['os lo', 'os la', 'os los', 'os las'],
      ['se lo', 'se la', 'se los', 'se las'],
    ],
  },

  // ── 4. DEMONSTRATIVA PRONOMEN ──────────────────────────────────────────────
  {
    id: 'demonstrativa-alla',
    title: 'Demonstrativa pronomen — tre avstånd',
    group: 'demonstrativa',
    rows: ['Nära talaren (här / aquí)', 'Nära lyssnaren (där / ahí)', 'Långt bort (där borta / allí)'],
    columns: ['Mask. sg.', 'Fem. sg.', 'Mask. pl.', 'Fem. pl.', 'Neutrum (abstrakt)'],
    href: '/docs/pronomen/demonstrativa',
    note: 'Maskulinum singular slutar på -e (este, ese) eller saknar ändelse (aquel), medan maskulinum plural slutar på -os (estos, esos, aquellos).',
    answers: [
      ['este', 'esta', 'estos', 'estas', 'esto'],
      ['ese', 'esa', 'esos', 'esas', 'eso'],
      ['aquel', 'aquella', 'aquellos', 'aquellas', 'aquello'],
    ],
  },

  // ── 5. POSSESSIVA PRONOMEN ─────────────────────────────────────────────────
  {
    id: 'possessiva-obetonade',
    title: 'Obetonade possessiva (framför substantiv)',
    group: 'possessiva-obetonade',
    rows: ['min / mina', 'din / dina', 'hans / hennes / Er / deras', 'vår / våra', 'er / era (Spanien)'],
    columns: ['Maskulinum sg.', 'Femininum sg.', 'Maskulinum pl.', 'Femininum pl.'],
    href: '/docs/pronomen/possessiva',
    note: 'Endast nuestro och vuestro böjs i genus (maskulinum/femininum). Övriga böjs bara i numerus (singular/plural).',
    answers: [
      ['mi', 'mi', 'mis', 'mis'],
      ['tu', 'tu', 'tus', 'tus'],
      ['su', 'su', 'sus', 'sus'],
      ['nuestro', 'nuestra', 'nuestros', 'nuestras'],
      ['vuestro', 'vuestra', 'vuestros', 'vuestras'],
    ],
  },
  {
    id: 'possessiva-betonade',
    title: 'Betonade possessiva (efter substantiv / självständiga)',
    group: 'possessiva-betonade',
    rows: ['min (mío)', 'din (tuyo)', 'hans/hennes/deras (suyo)', 'vår (nuestro)', 'er (vuestro)'],
    columns: ['Maskulinum sg.', 'Femininum sg.', 'Maskulinum pl.', 'Femininum pl.'],
    href: '/docs/pronomen/possessiva',
    note: 'De betonade formerna böjs alltid i både genus och numerus efter det ägda ordet (t.ex. un amigo mío, la casa nuestra).',
    answers: [
      ['mío', 'mía', 'míos', 'mías'],
      ['tuyo', 'tuya', 'tuyos', 'tuyas'],
      ['suyo', 'suya', 'suyos', 'suyas'],
      ['nuestro', 'nuestra', 'nuestros', 'nuestras'],
      ['vuestro', 'vuestra', 'vuestros', 'vuestras'],
    ],
  },

  // ── 6. ADJEKTIVKONGRUENS ───────────────────────────────────────────────────
  {
    id: 'adjektiv-typer',
    title: 'Adjektivens böjningsmönster',
    group: 'adjektiv',
    rows: ['Slutar på -o (rojo)', 'Slutar på -or (hablador)', 'Slutar på -e (interesante)', 'Slutar på -z (feliz)', 'joven → jóvenes: accent i plural'],
    columns: ['Mask. sg.', 'Fem. sg.', 'Mask. pl.', 'Fem. pl.'],
    href: '/docs/adjektiv/kongruens',
    note: 'Adjektiv på -o och -or får -a i femininum; adjektiv på -e och de flesta konsonanter är lika i maskulinum och femininum singular. Observera z → c i felices och accenten i jóvenes!',
    answers: [
      ['rojo', 'roja', 'rojos', 'rojas'],
      ['hablador', 'habladora', 'habladores', 'habladoras'],
      ['interesante', 'interesante', 'interesantes', 'interesantes'],
      ['feliz', 'feliz', 'felices', 'felices'],
      ['joven', 'joven', 'jóvenes', 'jóvenes'],
    ],
  },

  // ── 7. KONJUNKTIV IMPERFEKT ────────────────────────────────────────────────
  {
    id: 'subjuntivo-imperfecto-ra',
    title: 'Imperfekt konjunktiv: -ra-formerna',
    group: 'konjunktiv-ra',
    rows: ['yo', 'tú', 'él / ella / usted', 'nosotros/-as', 'vosotros/-as', 'ellos / ellas / ustedes'],
    columns: ['hablar (ar)', 'comer (er)', 'vivir (ir)', 'tener (stark stam)'],
    href: '/docs/modus/imperfekt-konjunktiv',
    note: 'Bildas från 3:e person plural av preteritum minus -ron. Observera accenttecknet på nosotros-formen (habláramos, comiéramos, tuviéramos).',
    answers: [
      ['hablara', 'comiera', 'viviera', 'tuviera'],
      ['hablaras', 'comieras', 'vivieras', 'tuvieras'],
      ['hablara', 'comiera', 'viviera', 'tuviera'],
      ['habláramos', 'comiéramos', 'viviéramos', 'tuviéramos'],
      ['hablarais', 'comierais', 'vivierais', 'tuvierais'],
      ['hablaran', 'comieran', 'vivieran', 'tuvieran'],
    ],
  },
  {
    id: 'subjuntivo-imperfecto-se',
    title: 'Imperfekt konjunktiv: -se-formerna',
    group: 'konjunktiv-se',
    rows: ['yo', 'tú', 'él / ella / usted', 'nosotros/-as', 'vosotros/-as', 'ellos / ellas / ustedes'],
    columns: ['hablar (ar)', 'comer (er)', 'vivir (ir)', 'tener (stark stam)'],
    href: '/docs/fordjupning/verbochvalens/imperfekt-konjunktiv-ra-kontra-se-samt-futuro-de-subjuntivo',
    note: 'Alternativ konjunktivform som är vanlig i skrift och formell spanska. Observera accenttecknet på nosotros (hablásemos, comiésemos, tuviésemos).',
    answers: [
      ['hablase', 'comiese', 'viviese', 'tuviese'],
      ['hablases', 'comieses', 'vivieses', 'tuvieses'],
      ['hablase', 'comiese', 'viviese', 'tuviese'],
      ['hablásemos', 'comiésemos', 'viviésemos', 'tuviésemos'],
      ['hablaseis', 'comieseis', 'vivieseis', 'tuvieseis'],
      ['hablasen', 'comiesen', 'viviesen', 'tuviesen'],
    ],
  },

  // ── 8. STARKA PRETERITA ────────────────────────────────────────────────────
  {
    id: 'preterito-u-stam',
    title: 'Starka preterita — u-stammar (poner, poder, saber, tener)',
    group: 'preterito-starka',
    rows: ['yo', 'tú', 'él / ella', 'nosotros/-as', 'vosotros/-as', 'ellos / ellas'],
    columns: ['poner (pus-)', 'poder (pud-)', 'saber (sup-)', 'tener (tuv-)'],
    href: '/docs/verb/tempus/preteritum',
    note: 'Starka preteritastammar har obetonade ändelser i 1:a och 3:e person singular (-e, -o) och saknar grafisk accent.',
    answers: [
      ['puse', 'pude', 'supe', 'tuve'],
      ['pusiste', 'pudiste', 'supiste', 'tuviste'],
      ['puso', 'pudo', 'supo', 'tuvo'],
      ['pusimos', 'pudimos', 'supimos', 'tuvimos'],
      ['pusisteis', 'pudisteis', 'supisteis', 'tuvisteis'],
      ['pusieron', 'pudieron', 'supieron', 'tuvieron'],
    ],
  },
  {
    id: 'preterito-i-j-stam',
    title: 'Starka preterita — i- & j-stammar (hacer, querer, decir, traer)',
    group: 'preterito-starka',
    rows: ['yo', 'tú', 'él / ella', 'nosotros/-as', 'vosotros/-as', 'ellos / ellas'],
    columns: ['hacer (hic-)', 'querer (quis-)', 'decir (dij-)', 'traer (traj-)'],
    href: '/docs/verb/tempus/preteritum',
    note: 'Observera "hizo" med z framför o, samt att j-stammarna tappar "i" i 3:e person plural (-eron: dijeron, trajeron, inte *-ieron).',
    answers: [
      ['hice', 'quise', 'dije', 'traje'],
      ['hiciste', 'quisiste', 'dijiste', 'trajiste'],
      ['hizo', 'quiso', 'dijo', 'trajo'],
      ['hicimos', 'quisimos', 'dijimos', 'trajimos'],
      ['hicisteis', 'quisisteis', 'dijisteis', 'trajisteis'],
      ['hicieron', 'quisieron', 'dijeron', 'trajeron'],
    ],
  },

  // ── 9. DIALEKTAL VARIATION & VOSEO ─────────────────────────────────────────
  {
    id: 'voseo-rioplatense',
    title: 'Rioplatensiskt voseo vs. tuteo (presens & imperativ)',
    group: 'voseo',
    rows: ['-ar (hablar / cantá)', '-er (comer / comé)', '-ir (vivir / viví)'],
    columns: ['Tuteo presens (tú)', 'Voseo presens (vos)', 'Tuteo imperativ (tú)', 'Voseo imperativ (vos)'],
    href: '/docs/fordjupning/variationochnorm/voseo-i-fullstandig-morfologisk-och-sociolingvistisk-matris',
    note: 'I rioplatensiskt voseo är presensformen alltid slutbetonad (hablás, comés, vivís), och imperativen slutar på betonad vokal utan diftongering (hablá, comé, viví).',
    answers: [
      ['hablas', 'hablás', 'habla', 'hablá'],
      ['comes', 'comés', 'come', 'comé'],
      ['vives', 'vivís', 'vive', 'viví'],
    ],
  },

  // ── 10. OREGELBUNDNA PARTICIP ──────────────────────────────────────────────
  {
    id: 'participios-irregulares',
    title: 'Klassiska oregelbundna particip',
    group: 'particip',
    rows: ['abrir & cubrir', 'decir & hacer', 'escribir & poner', 'ver & volver'],
    columns: ['Verb 1', 'Particip 1', 'Verb 2', 'Particip 2'],
    href: '/docs/verb/participio',
    note: 'Dessa oregelbundna particip slutar på -to, -so eller -cho och förblir oförändrade med haber (ha escrito), men kongruerar vid passiv och adjektivisk användning.',
    answers: [
      ['abrir', 'abierto', 'cubrir', 'cubierto'],
      ['decir', 'dicho', 'hacer', 'hecho'],
      ['escribir', 'escrito', 'poner', 'puesto'],
      ['ver', 'visto', 'volver', 'vuelto'],
    ],
  },
];

export type Piece = { id: string; text: string };
export type Placements = Record<string, string>;

export const cellKey = (row: number, col: number) => `${row}-${col}`;

export function getPuzzleRows(puzzle: TablePuzzle): string[] {
  return puzzle.rows || DEFAULT_ROWS;
}

export function makePieces(puzzle: TablePuzzle): Piece[] {
  return puzzle.answers.flatMap((row, r) =>
    row.flatMap((text, c) =>
      puzzle.disabledColumns?.includes(c) ? [] : [{ id: cellKey(r, c), text }]
    )
  );
}

export function shuffledPieces(puzzle: TablePuzzle): Piece[] {
  const pieces = makePieces(puzzle);
  for (let i = pieces.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [pieces[i], pieces[j]] = [pieces[j], pieces[i]];
  }
  return pieces;
}

export function normalizeTableAnswer(value: string): string {
  return value.normalize('NFC').trim().toLowerCase().replace(/\s+/g, ' ').replace(/^[-–—]$/, '–');
}

export function isTableAnswerCorrect(value: string, expected: string): boolean {
  return normalizeTableAnswer(value) === normalizeTableAnswer(expected);
}

export function placePiece(current: Placements, cell: string, piece: string): Placements {
  const next = { ...current };
  const origin = Object.keys(next).find(key => next[key] === piece);
  const displaced = next[cell];
  if (origin === cell) return current;
  if (origin) {
    if (displaced) next[origin] = displaced;
    else delete next[origin];
  }
  next[cell] = piece;
  return next;
}

export function isPuzzleCellActive(puzzle: TablePuzzle, col: number): boolean {
  return !puzzle.disabledColumns?.includes(col);
}

export function isPuzzleAnswerCorrect(
  puzzle: TablePuzzle,
  row: number,
  col: number,
  value: string
): boolean {
  return (
    isPuzzleCellActive(puzzle, col) &&
    [puzzle.answers[row][col], ...(puzzle.alternatives?.[cellKey(row, col)] ?? [])].some(expected =>
      isTableAnswerCorrect(value, expected)
    )
  );
}
