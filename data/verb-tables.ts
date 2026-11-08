import { VERB_DATA, type VerbEntry } from './verbs';

export type VerbModus = 'indikativ' | 'konjunktiv' | 'imperativ';

export const MODES: { id: VerbModus; label: string }[] = [
  { id: 'indikativ', label: 'Indikativ' },
  { id: 'konjunktiv', label: 'Konjunktiv' },
  { id: 'imperativ', label: 'Imperativ' },
];

export const PERSON_LABELS = [
  'yo',
  'tú',
  'él / ella / usted',
  'nosotros/-as',
  'vosotros/-as',
  'ellos / ellas / ustedes',
];

export const IMPERATIVE_LABELS = [
  'tú (du)',
  'él / usted (Ni)',
  'nosotros (låt oss)',
  'vosotros (ni)',
  'ellos / ustedes (Ni pl.)',
];

export const VERB_COLUMNS: Record<VerbModus, { id: string; label: string }[]> = {
  indikativ: [
    { id: 'presens', label: 'Presens' },
    { id: 'preteritum', label: 'Preteritum' },
    { id: 'imperfekt', label: 'Imperfekt' },
    { id: 'perfekt', label: 'Perfekt' },
    { id: 'futurum2', label: 'Futurum (enkelt)' },
    { id: 'konditionalis', label: 'Konditionalis' },
  ],
  konjunktiv: [
    { id: 'presens', label: 'Presens konjunktiv' },
    { id: 'imperfekt', label: 'Imperfekt konjunktiv' },
  ],
  imperativ: [
    { id: 'presens', label: 'Positiv imperativ' },
  ],
};

export type VerbTable = {
  rows: string[];
  columns: { id: string; label: string }[];
  answers: string[][];
  alternatives: string[][][];
};

export type SpanishVerbCatalogItem = {
  inf: string;
  swe: string;
  type: 'regular' | 'oregelbundna' | 'diftongerande' | 'vokalskiftande' | 'reflexiva';
};

/** Build a unified catalog of Spanish verbs available across tenses. */
export function getSpanishVerbCatalog(): SpanishVerbCatalogItem[] {
  const seen = new Map<string, SpanishVerbCatalogItem>();
  const priorityOrder: SpanishVerbCatalogItem['type'][] = [
    'regular',
    'oregelbundna',
    'diftongerande',
    'vokalskiftande',
    'reflexiva',
  ];

  for (const type of priorityOrder) {
    const list = VERB_DATA[`presens_indikativ_${type}`] || [];
    for (const entry of list) {
      if (!seen.has(entry.inf)) {
        seen.set(entry.inf, {
          inf: entry.inf,
          swe: entry.swe,
          type,
        });
      }
    }
  }
  return Array.from(seen.values());
}

const HABER_PRESENS = ['he', 'has', 'ha', 'hemos', 'habéis', 'han'];
const REFLEXIVE_PRONOUNS = ['me', 'te', 'se', 'nos', 'os', 'se'];

function findInVerbData(tense: string, modus: VerbModus, inf: string): VerbEntry | undefined {
  const types = ['regular', 'oregelbundna', 'diftongerande', 'vokalskiftande', 'reflexiva'];
  for (const t of types) {
    const key = `${tense}_${modus}_${t}`;
    const list = VERB_DATA[key];
    if (!list) continue;
    const found = list.find(v => {
      if (v.inf === inf) return true;
      const parts = v.inf.split(/\s*\/\s*/);
      return parts.includes(inf);
    });
    if (found) return found;
  }
  return undefined;
}

// Explicit curated paradigms for catalog verbs not fully expanded in VERB_DATA:
const IRREGULAR_PARTICIPLES: Record<string, string> = {
  abrir: 'abierto',
  volver: 'vuelto',
  decir: 'dicho',
  hacer: 'hecho',
  poner: 'puesto',
  ver: 'visto',
  escribir: 'escrito',
  oír: 'oído',
  leer: 'leído',
  traer: 'traído',
};

const FUTURE_COND_STEMS: Record<string, string> = {
  tener: 'tendr',
  poner: 'pondr',
  salir: 'saldr',
  venir: 'vendr',
  poder: 'podr',
  saber: 'sabr',
  querer: 'querr',
  decir: 'dir',
  hacer: 'har',
};

const CURATED_PRETERITES: Record<string, string[]> = {
  dormir: ['dormí', 'dormiste', 'durmió', 'dormimos', 'dormisteis', 'durmieron'],
  preferir: ['preferí', 'preferiste', 'prefirió', 'preferimos', 'preferisteis', 'prefirieron'],
  pedir: ['pedí', 'pediste', 'pidió', 'pedimos', 'pedisteis', 'pidieron'],
  seguir: ['seguí', 'seguiste', 'siguió', 'seguimos', 'seguisteis', 'siguieron'],
  servir: ['serví', 'serviste', 'sirvió', 'servimos', 'servisteis', 'sirvieron'],
  repetir: ['repetí', 'repetiste', 'repitió', 'repetimos', 'repetisteis', 'repitieron'],
  reír: ['reí', 'reíste', 'rió', 'reímos', 'reísteis', 'rieron'],
  conseguir: ['conseguí', 'conseguiste', 'consiguió', 'conseguimos', 'conseguisteis', 'consiguieron'],
  elegir: ['elegí', 'elegiste', 'eligió', 'elegimos', 'elegisteis', 'elegieron'],
  medir: ['medí', 'mediste', 'midió', 'medimos', 'medisteis', 'midieron'],
  oír: ['oí', 'oíste', 'oyó', 'oímos', 'oísteis', 'oyeron'],
  leer: ['leí', 'leíste', 'leyó', 'leímos', 'leísteis', 'leyeron'],
  divertirse: ['me divertí', 'te divertiste', 'se divirtió', 'nos divertimos', 'os divertisteis', 'se divirtieron'],
  sentirse: ['me sentí', 'te sentiste', 'se sintió', 'nos sentimos', 'os sentisteis', 'se sintieron'],
  vestirse: ['me vestí', 'te vestiste', 'se vistió', 'nos vestimos', 'os vestisteis', 'se vistieron'],
  empezar: ['empecé', 'empezaste', 'empezó', 'empezamos', 'empezasteis', 'empezaron'],
  jugar: ['jugué', 'jugaste', 'jugó', 'jugamos', 'jugasteis', 'jugaron'],
};

const CURATED_IMPERFECT_IND: Record<string, string[]> = {
  ver: ['veía', 'veías', 'veía', 'veíamos', 'veíais', 'veían'],
};

const CURATED_PRESENT_SUBJ: Record<string, string[]> = {
  saber: ['sepa', 'sepas', 'sepa', 'sepamos', 'sepáis', 'sepan'],
  dar: ['dé', 'des', 'dé', 'demos', 'deis', 'den'],
  oír: ['oiga', 'oigas', 'oiga', 'oigamos', 'oigáis', 'oigan'],
  traer: ['traiga', 'traigas', 'traiga', 'traigamos', 'traigáis', 'traigan'],
  conseguir: ['consiga', 'consigas', 'consiga', 'consigamos', 'consigáis', 'consigan'],
  seguir: ['siga', 'sigas', 'siga', 'sigamos', 'sigáis', 'sigan'],
  elegir: ['elija', 'elijas', 'elija', 'elijamos', 'elijáis', 'elijan'],
  pedir: ['pida', 'pidas', 'pida', 'pidamos', 'pidáis', 'pidan'],
  servir: ['sirva', 'sirvas', 'sirva', 'sirvamos', 'sirváis', 'sirvan'],
  repetir: ['repita', 'repitas', 'repita', 'repitamos', 'repitáis', 'repitan'],
  reír: ['ría', 'rías', 'ría', 'riamos', 'riais', 'rían'],
  medir: ['mida', 'midas', 'mida', 'midamos', 'midáis', 'midan'],
  dormir: ['duerma', 'duermas', 'duerma', 'durmamos', 'durmáis', 'duerman'],
  preferir: ['prefiera', 'prefieras', 'prefiera', 'prefiramos', 'prefiráis', 'prefieran'],
  sentirse: ['me sienta', 'te sientas', 'se sienta', 'nos sintamos', 'os sintáis', 'se sientan'],
  divertirse: ['me divierta', 'te diviertas', 'se divierta', 'nos divirtamos', 'os divirtáis', 'se diviertan'],
  vestirse: ['me vista', 'te vistas', 'se vista', 'nos vistamos', 'os vistáis', 'se vistan'],
  pensar: ['piense', 'pienses', 'piense', 'pensemos', 'penséis', 'piensen'],
  cerrar: ['cierre', 'cierres', 'cierre', 'cerremos', 'cerréis', 'cierren'],
  empezar: ['empiece', 'empieces', 'empiece', 'empecemos', 'empecéis', 'empiecen'],
  despertarse: ['me despierte', 'te despiertes', 'se despierte', 'nos despertemos', 'os despertéis', 'se despierten'],
  volver: ['vuelva', 'vuelvas', 'vuelva', 'volvamos', 'volváis', 'vuelvan'],
  contar: ['cuente', 'cuentes', 'cuente', 'contemos', 'contéis', 'cuenten'],
  encontrar: ['encuentre', 'encuentres', 'encuentre', 'encontremos', 'encontréis', 'encuentren'],
  acostarse: ['me acueste', 'te acuestes', 'se acueste', 'nos acostemos', 'os acostéis', 'se acuesten'],
  querer: ['quiera', 'quieras', 'quiera', 'queramos', 'queráis', 'quieran'],
  jugar: ['juegue', 'juegues', 'juegue', 'juguemos', 'juguéis', 'jueguen'],
  perder: ['pierda', 'pierdas', 'pierda', 'perdamos', 'perdáis', 'pierdan'],
  entender: ['entienda', 'entiendas', 'entienda', 'entendamos', 'entendáis', 'entiendan'],
};

const CURATED_REFLEXIVE_IMPERATIVES: Record<string, string[]> = {
  bañarse: ['báñate', 'báñese', 'bañémonos', 'bañaos', 'báñense'],
  ducharse: ['dúchate', 'dúchese', 'duchémonos', 'duchaos', 'dúchense'],
  levantarse: ['levántate', 'levántese', 'levantémonos', 'levantaos', 'levántense'],
  llamarse: ['llámate', 'llámese', 'llamémonos', 'llamaos', 'llámense'],
  afeitarse: ['aféitate', 'aféitese', 'afeitémonos', 'afeitaos', 'aféitense'],
  peinarse: ['péinate', 'péinese', 'peinémonos', 'peinaos', 'péinense'],
  preocuparse: ['preocúpate', 'preocúpese', 'preocupémonos', 'preocupaos', 'preocúpense'],
  aburrirse: ['abúrrete', 'abúrrase', 'aburrámonos', 'aburríos', 'abúrranse'],
  divertirse: ['diviértete', 'diviértase', 'divirtámonos', 'divertíos', 'diviértanse'],
  acostarse: ['acuéstate', 'acuéstese', 'acostémonos', 'acostaos', 'acuéstense'],
  despertarse: ['despiértate', 'despiértese', 'despertémonos', 'despertaos', 'despiértense'],
  sentirse: ['siéntete', 'siéntase', 'sintámonos', 'sentíos', 'siéntanse'],
  vestirse: ['vístete', 'vístase', 'vistámonos', 'vestíos', 'vístanse'],
};

/** Regular & systematic Spanish conjugation fallback when a verb is only listed in present tense in VERB_DATA. */
function conjugateSpanishFallback(infRaw: string, tense: string, modus: VerbModus): string[] {
  const found = findInVerbData(tense, modus, infRaw);
  if (found) {
    if (modus === 'imperativ') {
      return found.forms.slice(1);
    }
    return found.forms;
  }

  const isReflexive = infRaw.endsWith('se');
  const inf = isReflexive ? infRaw.slice(0, -2) : infRaw;
  const ending = inf.slice(-2);
  const stem = inf.slice(0, -2);
  const withRefl = (forms: string[]) =>
    isReflexive ? forms.map((f, i) => `${REFLEXIVE_PRONOUNS[i]} ${f}`) : forms;

  if (modus === 'indikativ') {
    if (tense === 'preteritum') {
      if (CURATED_PRETERITES[infRaw]) return CURATED_PRETERITES[infRaw];
      if (CURATED_PRETERITES[inf]) return withRefl(CURATED_PRETERITES[inf]);
      if (ending === 'ar') {
        return withRefl([`${stem}é`, `${stem}aste`, `${stem}ó`, `${stem}amos`, `${stem}asteis`, `${stem}aron`]);
      }
      return withRefl([`${stem}í`, `${stem}iste`, `${stem}ió`, `${stem}imos`, `${stem}isteis`, `${stem}ieron`]);
    }
    if (tense === 'imperfekt') {
      if (CURATED_IMPERFECT_IND[inf]) return withRefl(CURATED_IMPERFECT_IND[inf]);
      if (ending === 'ar') {
        return withRefl([`${stem}aba`, `${stem}abas`, `${stem}aba`, `${stem}ábamos`, `${stem}abais`, `${stem}aban`]);
      }
      return withRefl([`${stem}ía`, `${stem}ías`, `${stem}ía`, `${stem}íamos`, `${stem}íais`, `${stem}ían`]);
    }
    if (tense === 'perfekt') {
      const part = IRREGULAR_PARTICIPLES[inf] || (ending === 'ar' ? `${stem}ado` : `${stem}ido`);
      return withRefl(HABER_PRESENS.map(h => `${h} ${part}`));
    }
    if (tense === 'futurum2') {
      const futStem = FUTURE_COND_STEMS[inf] || inf;
      return withRefl([`${futStem}é`, `${futStem}ás`, `${futStem}á`, `${futStem}emos`, `${futStem}éis`, `${futStem}án`]);
    }
    if (tense === 'konditionalis') {
      const condStem = FUTURE_COND_STEMS[inf] || inf;
      return withRefl([`${condStem}ía`, `${condStem}ías`, `${condStem}ía`, `${condStem}íamos`, `${condStem}íais`, `${condStem}ían`]);
    }
  }

  if (modus === 'konjunktiv') {
    if (tense === 'presens') {
      if (CURATED_PRESENT_SUBJ[infRaw]) return CURATED_PRESENT_SUBJ[infRaw];
      if (CURATED_PRESENT_SUBJ[inf]) return withRefl(CURATED_PRESENT_SUBJ[inf]);
      if (ending === 'ar') {
        return withRefl([`${stem}e`, `${stem}es`, `${stem}e`, `${stem}emos`, `${stem}éis`, `${stem}en`]);
      }
      return withRefl([`${stem}a`, `${stem}as`, `${stem}a`, `${stem}amos`, `${stem}áis`, `${stem}an`]);
    }
    if (tense === 'imperfekt') {
      const pret = conjugateSpanishFallback(inf, 'preteritum', 'indikativ');
      const ellosForm = pret[5].replace(/^[a-z]+\s+/, '');
      const subjStem = ellosForm.replace(/ron$/, '');
      if (subjStem.endsWith('a')) {
        const base = subjStem.slice(0, -1);
        return withRefl([`${subjStem}ra`, `${subjStem}ras`, `${subjStem}ra`, `${base}áramos`, `${subjStem}rais`, `${subjStem}ran`]);
      }
      const base = subjStem.replace(/ie$/, 'ié').replace(/e$/, 'é');
      return withRefl([`${subjStem}ra`, `${subjStem}ras`, `${subjStem}ra`, `${base}ramos`, `${subjStem}rais`, `${subjStem}ran`]);
    }
  }

  if (modus === 'imperativ') {
    if (CURATED_REFLEXIVE_IMPERATIVES[infRaw]) {
      return CURATED_REFLEXIVE_IMPERATIVES[infRaw];
    }
    const presInd = findInVerbData('presens', 'indikativ', infRaw)?.forms || findInVerbData('presens', 'indikativ', inf)?.forms;
    const túForm = presInd ? presInd[2].replace(/^se\s+/, '') : ending === 'ar' ? `${stem}a` : `${stem}e`;
    const subj = conjugateSpanishFallback(inf, 'presens', 'konjunktiv');
    const vosForm = `${inf.slice(0, -1)}d`;
    return [túForm, subj[2], subj[3], vosForm, subj[5]];
  }

  const pres = findInVerbData('presens', 'indikativ', infRaw);
  return pres ? pres.forms : [`${stem}o`, `${stem}as`, `${stem}a`, `${stem}amos`, `${stem}áis`, `${stem}an`];
}

export function buildVerbTable(
  infinitive: string,
  modus: VerbModus,
  selection = 'alla'
): VerbTable {
  const available = VERB_COLUMNS[modus];
  const columns = selection === 'alla' ? available : available.filter(c => c.id === selection);
  const rows = modus === 'imperativ' ? IMPERATIVE_LABELS : PERSON_LABELS;

  const colForms = columns.map(col => conjugateSpanishFallback(infinitive, col.id, modus));
  const answers = rows.map((_, r) => columns.map((__, c) => colForms[c][r] || '–'));
  const alternatives = answers.map(row =>
    row.map((form, c) => {
      const colId = columns[c].id;
      if (modus === 'konjunktiv' && colId === 'imperfekt') {
        const seForm = form
          .replace(/áramos$/, 'ásemos')
          .replace(/iéramos$/, 'iésemos')
          .replace(/ra$/, 'se')
          .replace(/ras$/, 'ses')
          .replace(/rais$/, 'seis')
          .replace(/ran$/, 'sen');
        if (seForm !== form) {
          return [form, seForm];
        }
      }
      return [form];
    })
  );

  return { rows, columns, answers, alternatives };
}

export function matchesVerbForm(input: string, forms: string[]): boolean {
  const normalized = (s: string) =>
    s
      .normalize('NFC')
      .trim()
      .toLowerCase()
      .replace(/[.!]$/, '')
      .replace(/\s+/g, ' ');
  return forms.some(form => normalized(input) === normalized(form));
}
