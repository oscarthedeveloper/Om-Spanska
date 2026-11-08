/**
 * Konstruktionsdrillen data – träna spanskans centrala grammatiska val och rektion:
 * - ser-estar: Valet mellan ser och estar + grammatisk funktion (identitet, egenskap, plats, tillstånd)
 * - por-para: Valet mellan por och para + semantisk roll (orsak, mål, mottagare, tid, rörelse)
 * - personligt-a: Personligt a vs. inget a (∅) framför direkt objekt
 * - verbrektion: Verb + styrda prepositioner (soñar con, pensar en, acabar de, empezar a, tener que, dejar de)
 */

export type KonstruktionRule =
  | 'identitet-egenskap'
  | 'tillstand-plats'
  | 'orsak-medel'
  | 'mal-mottagare'
  | 'personligt-a'
  | 'sakobjekt'
  | 'fast-verbrektion'
  | 'forandring-tillstand'
  | 'forandring-resultat'
  | 'forandring-karaktar'
  | 'forandring-process'
  | 'framtid-konjunktiv'
  | 'vana-indikativ';

export type KonstruktionCategoryKey =
  | 'ser-estar'
  | 'por-para'
  | 'personligt-a'
  | 'verbrektion'
  | 'forandringsverb'
  | 'framtid-konjunktiv';

export interface KonstruktionTarget {
  id: string;
  cue: string;
  answer: string;
  acceptedAlternatives?: string[];
  rule: KonstruktionRule;
  function: string;
  governor: string;
  requireRuleIdentification?: boolean;
  options?: string[];
}

export interface KonstruktionItem {
  id: string;
  category: KonstruktionCategoryKey;
  level: string;
  context: string;
  prompt: string;
  targets: KonstruktionTarget[];
  completedSentence: string;
  editorialNote: string;
  source: {
    lesson: string;
    href: string;
    section: string;
  };
}

export const KONSTRUKTION_RULE_LABELS: Record<KonstruktionRule, string> = {
  'identitet-egenskap': 'Identitet / ursprung / egenskap (ser)',
  'tillstand-plats': 'Tillstånd / resultat / plats (estar)',
  'orsak-medel': 'Orsak / väg / utbyte / tidsrymd (por)',
  'mal-mottagare': 'Mål / mottagare / deadline (para)',
  'personligt-a': 'Bestämd person som direkt objekt (a)',
  'sakobjekt': 'Sak eller obestämd roll (utan a)',
  'fast-verbrektion': 'Fast prepositionsrektion',
  'forandring-tillstand': 'Tillfälligt fysiskt/känslomässigt tillstånd (ponerse)',
  'forandring-resultat': 'Resultat av händelse eller förlust (quedarse)',
  'forandring-karaktar': 'Inre karaktärs- eller personlighetsförändring (volverse)',
  'forandring-process': 'Avsiktlig utveckling, yrke eller prestation (hacerse / llegar a ser)',
  'framtid-konjunktiv': 'Temporal / koncessiv framtidssyftning (kräver konjunktiv)',
  'vana-indikativ': 'Habituell handling eller faktum i nutid/dåtid (indikativ)',
};

export const KONSTRUKTION_CATEGORY_DEFINITIONS: Record<
  KonstruktionCategoryKey,
  { label: string; description: string }
> = {
  'ser-estar': {
    label: 'Ser eller estar',
    description: 'Skilj mellan bestående klassificering/identitet/tidpunkt (ser) och tillfälligt tillstånd, läge i rummet eller resultat (estar).',
  },
  'por-para': {
    label: 'Por eller para',
    description: 'Skilj mellan orsak, medel, rörelse genom och utbyte (por) respektive syfte, destination, mottagare och tidsgräns (para).',
  },
  'personligt-a': {
    label: 'Personligt a',
    description: 'Avgör när ett direkt objekt ska föregås av personligt a (specifik person eller husdjur) och när det står utan preposition.',
  },
  'verbrektion': {
    label: 'Verb & preposition (rektion)',
    description: 'Träna spanska verb och verbperifraser som styr en bestämd preposition: soñar con, pensar en, acabar de, empezar a, tener que.',
  },
  'forandringsverb': {
    label: 'Förändringsverben (att bli)',
    description: 'Välj rätt verb för förändring: ponerse (tillstånd), quedarse (kvarstående resultat), volverse (karaktär) eller hacerse / llegar a ser (avsiktlig process).',
  },
  'framtid-konjunktiv': {
    label: 'Temporala satser (framtid vs. vana)',
    description: 'Avgör om en bisats med en cuanto, tan pronto como eller antes de que kräver konjunktiv (framtid) eller indikativ (vana/faktum).',
  },
};

export const KONSTRUKTION_ITEMS: KonstruktionItem[] = [
  // ── 1. SER ELLER ESTAR ─────────────────────────────────────────────────────
  {
    id: 'K-SE-01',
    category: 'ser-estar',
    level: 'A1',
    context: 'Du presenterar din syster och berättar var hon befinner sig just nu.',
    prompt: 'Mi hermana {{1}} médica, pero hoy {{2}} en Madrid por un congreso.',
    targets: [
      {
        id: '1',
        cue: 'ser / estar (presens, 3 sg.)',
        answer: 'es',
        rule: 'identitet-egenskap',
        function: 'Yrke och identitet',
        governor: 'Mi hermana (subjekt)',
        requireRuleIdentification: true,
        options: ['es', 'está', 'son', 'están'],
      },
      {
        id: '2',
        cue: 'ser / estar (presens, 3 sg.)',
        answer: 'está',
        rule: 'tillstand-plats',
        function: 'Geografisk plats / befintlighet',
        governor: 'en Madrid (rumsbestämning)',
        requireRuleIdentification: true,
        options: ['es', 'está', 'eres', 'estás'],
      },
    ],
    completedSentence: 'Mi hermana es médica, pero hoy está en Madrid por un congreso.',
    editorialNote: 'Yrke och identitet uttrycks alltid med "ser" (es médica), medan fysisk plats uttrycks med "estar" (está en Madrid).',
    source: {
      lesson: 'E01 · Ser och estar',
      href: '/mer/ser-och-estar',
      section: 'Grundskillnaden mellan ser och estar',
    },
  },
  {
    id: 'K-SE-02',
    category: 'ser-estar',
    level: 'A2',
    context: 'Samma adjektiv ("listo") byter betydelse beroende på om du väljer ser eller estar.',
    prompt: 'Carlos {{1}} muy listo, pero todavía no {{2}} listo para salir.',
    targets: [
      {
        id: '1',
        cue: 'ser listo = vara smart / klipsk',
        answer: 'es',
        rule: 'identitet-egenskap',
        function: 'Karaktärsegenskap (ser listo = klipsk)',
        governor: 'listo (predikativ)',
        requireRuleIdentification: true,
        options: ['es', 'está'],
      },
      {
        id: '2',
        cue: 'estar listo = vara redo / klar',
        answer: 'está',
        rule: 'tillstand-plats',
        function: 'Aktuellt tillstånd (estar listo = redo)',
        governor: 'listo para salir',
        requireRuleIdentification: true,
        options: ['es', 'está'],
      },
    ],
    completedSentence: 'Carlos es muy listo, pero todavía no está listo para salir.',
    editorialNote: 'Med "ser" betyder "listo" smart/klipsk; med "estar" betyder det redo/färdig.',
    source: {
      lesson: 'E01 · Ser och estar',
      href: '/mer/ser-och-estar',
      section: 'Adjektiv som ändrar betydelse',
    },
  },
  {
    id: 'K-SE-03',
    category: 'ser-estar',
    level: 'B1',
    context: 'OBS på händelser! Var ett möte, en konsert eller en fest äger rum uttrycks inte som fysiska föremål.',
    prompt: '¿Sabes dónde {{1}} el concierto esta noche? — Sí, {{2}} en el Teatro Real.',
    targets: [
      {
        id: '1',
        cue: 'ser / estar vid evenemang',
        answer: 'es',
        rule: 'identitet-egenskap',
        function: 'Plats för händelse/evenemang ("äga rum")',
        governor: 'el concierto (händelsesubjekt)',
        requireRuleIdentification: true,
        options: ['es', 'está'],
      },
      {
        id: '2',
        cue: 'ser / estar vid evenemang',
        answer: 'es',
        rule: 'identitet-egenskap',
        function: 'Tids- och platsangivelse för evenemang',
        governor: 'en el Teatro Real',
        requireRuleIdentification: false,
        options: ['es', 'está'],
      },
    ],
    completedSentence: '¿Sabes dónde es el concierto esta noche? — Sí, es en el Teatro Real.',
    editorialNote: 'När subjektet är en händelse (la fiesta, el concierto, la reunión) används "ser" i betydelsen "äga rum", även vid plats!',
    source: {
      lesson: 'E01 · Ser och estar',
      href: '/mer/ser-och-estar',
      section: 'Tid och plats för händelser',
    },
  },

  // ── 2. POR ELLER PARA ──────────────────────────────────────────────────────
  {
    id: 'K-PP-01',
    category: 'por-para',
    level: 'A2',
    context: 'Du berättar vem en present är till och varför du köpte den.',
    prompt: 'He comprado este libro {{1}} mi abuela {{2}} su cumpleaños.',
    targets: [
      {
        id: '1',
        cue: 'por / para (mottagare)',
        answer: 'para',
        rule: 'mal-mottagare',
        function: 'Mottagare av presenten',
        governor: 'mi abuela',
        requireRuleIdentification: true,
        options: ['por', 'para'],
      },
      {
        id: '2',
        cue: 'por / para (anledning / orsak)',
        answer: 'por',
        rule: 'orsak-medel',
        function: 'Orsak / med anledning av',
        governor: 'su cumpleaños',
        requireRuleIdentification: true,
        options: ['por', 'para'],
      },
    ],
    completedSentence: 'He comprado este libro para mi abuela por su cumpleaños.',
    editorialNote: 'Mottagaren markeras med "para" (till mormor), medan orsaken eller anledningen markeras med "por" (på grund av hennes födelsedag).',
    source: {
      lesson: 'E02 · Por och para',
      href: '/mer/por-och-para',
      section: 'Orsak (por) mot mål och mottagare (para)',
    },
  },
  {
    id: 'K-PP-02',
    category: 'por-para',
    level: 'B1',
    context: 'Rörelse genom en plats jämfört med slutdestination.',
    prompt: 'El tren que va {{1}} Sevilla pasa {{2}} Córdoba.',
    targets: [
      {
        id: '1',
        cue: 'por / para (slutdestination)',
        answer: 'para',
        rule: 'mal-mottagare',
        function: 'Riktning och slutdestination',
        governor: 'va (ir para)',
        requireRuleIdentification: true,
        options: ['por', 'para'],
      },
      {
        id: '2',
        cue: 'por / para (passera genom)',
        answer: 'por',
        rule: 'orsak-medel',
        function: 'Rörelse genom eller via en plats',
        governor: 'pasa (pasar por)',
        requireRuleIdentification: true,
        options: ['por', 'para'],
      },
    ],
    completedSentence: 'El tren que va para Sevilla pasa por Córdoba.',
    editorialNote: '"Para" pekar ut målet (mot Sevilla), medan "por" anger vägen eller platsen man passerar (via Córdoba).',
    source: {
      lesson: 'E02 · Por och para',
      href: '/mer/por-och-para',
      section: 'Rörelse i rummet',
    },
  },
  {
    id: 'K-PP-03',
    category: 'por-para',
    level: 'B1',
    context: 'Tidsuttryck: hur länge något pågår kontra när något senast ska vara klart.',
    prompt: 'Necesito el informe {{1}} el viernes, porque voy a viajar {{2}} dos semanas.',
    targets: [
      {
        id: '1',
        cue: 'por / para (deadline / tidsgräns)',
        answer: 'para',
        rule: 'mal-mottagare',
        function: 'Tidsgräns (senast på fredag)',
        governor: 'el viernes',
        requireRuleIdentification: true,
        options: ['por', 'para'],
      },
      {
        id: '2',
        cue: 'por / para (varaktighet)',
        answer: 'por',
        rule: 'orsak-medel',
        function: 'Tidsrymd (under två veckor)',
        governor: 'dos semanas',
        requireRuleIdentification: true,
        options: ['por', 'para'],
      },
    ],
    completedSentence: 'Necesito el informe para el viernes, porque voy a viajar por dos semanas.',
    editorialNote: 'Vid tid anger "para" en deadline (till/senast fredag), medan "por" anger varaktighet eller tidsrymd.',
    source: {
      lesson: 'E02 · Por och para',
      href: '/mer/por-och-para',
      section: 'Por och para i tidsuttryck',
    },
  },

  // ── 3. PERSONLIGT A ────────────────────────────────────────────────────────
  {
    id: 'K-PA-01',
    category: 'personligt-a',
    level: 'A2',
    context: 'Jämför direkt objekt som är en bestämd person med direkt objekt som är en sak.',
    prompt: 'Hoy visito {{1}} mis abuelos y después visito {{2}} el museo.',
    targets: [
      {
        id: '1',
        cue: 'a / ø framför "mis abuelos"',
        answer: 'a',
        rule: 'personligt-a',
        function: 'Personligt a framför bestämda personer som direkt objekt',
        governor: 'visito (transitivt verb)',
        requireRuleIdentification: true,
        options: ['a', 'ø (ingen preposition)'],
      },
      {
        id: '2',
        cue: 'a / ø framför "el museo"',
        answer: 'ø (ingen preposition)',
        acceptedAlternatives: ['ø', '-'],
        rule: 'sakobjekt',
        function: 'Sak som direkt objekt (utan preposition)',
        governor: 'visito (transitivt verb)',
        requireRuleIdentification: true,
        options: ['a', 'ø (ingen preposition)'],
      },
    ],
    completedSentence: 'Hoy visito a mis abuelos y después visito el museo.',
    editorialNote: 'När det direkta objektet är en bestämd person ("mis abuelos") krävs personligt "a". Framför saker och platser ("el museo") används inget "a".',
    source: {
      lesson: 'P02 · Personligt a',
      href: '/docs/prepositioner/personligt-a',
      section: 'När används personligt a?',
    },
  },
  {
    id: 'K-PA-02',
    category: 'personligt-a',
    level: 'B1',
    context: 'Obestämda pronomen för personer (alguien, nadie, quién) tar alltid personligt a som direkt objekt.',
    prompt: 'No conozco {{1}} nadie en esta ciudad, pero tengo {{2}} dos primos en Valencia.',
    targets: [
      {
        id: '1',
        cue: 'a / ø framför "nadie"',
        answer: 'a',
        rule: 'personligt-a',
        function: 'Personligt a framför personpronomenet nadie',
        governor: 'conozco',
        requireRuleIdentification: true,
        options: ['a', 'ø (ingen preposition)'],
      },
      {
        id: '2',
        cue: 'a / ø efter "tener"',
        answer: 'ø (ingen preposition)',
        acceptedAlternatives: ['ø', '-'],
        rule: 'sakobjekt',
        function: 'Objekt till verbet tener (normalt utan a)',
        governor: 'tengo (tener)',
        requireRuleIdentification: true,
        options: ['a', 'ø (ingen preposition)'],
      },
    ],
    completedSentence: 'No conozco a nadie en esta ciudad, pero tengo dos primos en Valencia.',
    editorialNote: 'Pronomenen "alguien", "nadie" och "quién" tar alltid personligt "a" som direkt objekt, medan verbet "tener" normalt står utan "a".',
    source: {
      lesson: 'P02 · Personligt a',
      href: '/docs/prepositioner/personligt-a',
      section: 'Undantaget med tener och pronomen som nadie',
    },
  },

  // ── 4. VERBREKTION & PERIFRASER ────────────────────────────────────────────
  {
    id: 'K-VR-01',
    category: 'verbrektion',
    level: 'B1',
    context: 'Många spanska verb styr en annan preposition än i svenskan ("drömma om", "tänka på").',
    prompt: 'Siempre sueño {{1}} viajar a Chile y pienso mucho {{2}} ese viaje.',
    targets: [
      {
        id: '1',
        cue: 'soñar + preposition ("drömma om")',
        answer: 'con',
        rule: 'fast-verbrektion',
        function: 'Prepositionsrektion vid soñar',
        governor: 'sueño (soñar con)',
        requireRuleIdentification: false,
        options: ['con', 'de', 'en', 'a'],
      },
      {
        id: '2',
        cue: 'pensar + preposition ("tänka på")',
        answer: 'en',
        rule: 'fast-verbrektion',
        function: 'Prepositionsrektion vid pensar',
        governor: 'pienso (pensar en)',
        requireRuleIdentification: false,
        options: ['en', 'sobre', 'de', 'a'],
      },
    ],
    completedSentence: 'Siempre sueño con viajar a Chile y pienso mucho en ese viaje.',
    editorialNote: 'På spanska heter det "soñar con" (drömma om) och "pensar en" (tänka på).',
    source: {
      lesson: 'V02 · Verbkonstruktion och rektion',
      href: '/docs/verb/verbkonstruktion',
      section: 'Verb med fast preposition',
    },
  },
  {
    id: 'K-VR-02',
    category: 'verbrektion',
    level: 'A2',
    context: 'Verbperifraser med infinitiv: att nyss ha gjort något ("acabar de") och att börja göra något ("empezar a").',
    prompt: 'Acabo {{1}} llegar a casa y ahora empiezo {{2}} preparar la cena.',
    targets: [
      {
        id: '1',
        cue: 'acabar + preposition + infinitiv ("nyss ha...")',
        answer: 'de',
        rule: 'fast-verbrektion',
        function: 'Perifrasen acabar de + infinitiv',
        governor: 'Acabo (acabar de)',
        requireRuleIdentification: false,
        options: ['de', 'a', 'en', 'por'],
      },
      {
        id: '2',
        cue: 'empezar + preposition + infinitiv ("börja att...")',
        answer: 'a',
        rule: 'fast-verbrektion',
        function: 'Perifrasen empezar a + infinitiv',
        governor: 'empiezo (empezar a)',
        requireRuleIdentification: false,
        options: ['a', 'de', 'con', 'para'],
      },
    ],
    completedSentence: 'Acabo de llegar a casa y ahora empiezo a preparar la cena.',
    editorialNote: '"Acabar de + infinitiv" betyder att nyss ha gjort något; rörelse- och startverb som "ir a", "empezar a" och "volver a" styr prepositionen "a".',
    source: {
      lesson: 'V08 · Verbperifraser',
      href: '/docs/verb/perifraser',
      section: 'Perifraser med a och de',
    },
  },
  // ── SER ELLER ESTAR MED ADJEKTIVSKIFTE ────────────────────────────────────
  {
    id: 'K-SE-04',
    category: 'ser-estar',
    level: 'B1',
    context: 'Du beskriver din brors intelligens kontra hans beredskap att gå till festen.',
    prompt: 'Mi hermano {{1}} muy listo y brillante, pero todavía no {{2}} listo para salir.',
    targets: [
      {
        id: '1',
        cue: 'intelligent / klipsk (permanent egenskap)',
        answer: 'es',
        acceptedAlternatives: ['Es'],
        rule: 'identitet-egenskap',
        function: 'Permanent egenskap hos subjektet (ser listo = begåvad)',
        governor: 'ser',
        requireRuleIdentification: true,
        options: ['es', 'está'],
      },
      {
        id: '2',
        cue: 'färdig / redo (tillfälligt tillstånd)',
        answer: 'está',
        acceptedAlternatives: ['Está'],
        rule: 'tillstand-plats',
        function: 'Resultativt tillstånd (estar listo = redo / färdig)',
        governor: 'estar',
        requireRuleIdentification: true,
        options: ['es', 'está'],
      },
    ],
    completedSentence: 'Mi hermano es muy listo y brillante, pero todavía no está listo para salir.',
    editorialNote: 'Adjektivet "listo" byter betydelse beroende på kopulaverb: "ser listo" = att vara klipsk/intelligent; "estar listo" = att vara beredd/klar.',
    source: {
      lesson: 'E01 · Ser och estar',
      href: '/mer/ser-och-estar',
      section: 'Adjektiv som skiftar betydelse med ser och estar',
    },
  },
  {
    id: 'K-SE-05',
    category: 'ser-estar',
    level: 'B1',
    context: 'Du recenserar en kock och soppan han just har lagat.',
    prompt: 'El nuevo cocinero {{1}} una persona muy buena, y la sopa de hoy {{2}} riquísima.',
    targets: [
      {
        id: '1',
        cue: 'godhjärtad / skicklig person',
        answer: 'es',
        acceptedAlternatives: ['Es'],
        rule: 'identitet-egenskap',
        function: 'Moralisk karaktär / inre kvalitet (ser bueno)',
        governor: 'ser',
        requireRuleIdentification: true,
        options: ['es', 'está'],
      },
      {
        id: '2',
        cue: 'smakar gott just nu (upplevt sinnesintryck)',
        answer: 'está',
        acceptedAlternatives: ['Está'],
        rule: 'tillstand-plats',
        function: 'Sinnesuppfattat tillstånd vid provsmakning (estar bueno/rico)',
        governor: 'estar',
        requireRuleIdentification: true,
        options: ['es', 'está'],
      },
    ],
    completedSentence: 'El nuevo cocinero es una persona muy buena, y la sopa de hoy está riquísima.',
    editorialNote: '"Ser bueno" om en person betyder snäll/godhjärtad eller kompetent; "estar bueno/rico" om mat syftar på den omedelbara smakupplevelsen.',
    source: {
      lesson: 'E01 · Ser och estar',
      href: '/mer/ser-och-estar',
      section: 'Betydelseskillnader vid mat och karaktär',
    },
  },

  // ── FLER POR ELLER PARA ────────────────────────────────────────────────────
  {
    id: 'K-PP-04',
    category: 'por-para',
    level: 'B1',
    context: 'Du motiverar ditt pluggande och förklarar varför du bytte arbetspass.',
    prompt: 'Estudio muchas horas {{1}} aprobar el examen final, pero hoy trabajé {{2}} mi compañero enfermo.',
    targets: [
      {
        id: '1',
        cue: 'syfte / avsikt (för att)',
        answer: 'para',
        acceptedAlternatives: ['Para'],
        rule: 'mal-mottagare',
        function: 'Avsikt / syfte inför infinitiv',
        governor: 'para',
        requireRuleIdentification: true,
        options: ['por', 'para'],
      },
      {
        id: '2',
        cue: 'ersättning / i någons ställe',
        answer: 'por',
        acceptedAlternatives: ['Por'],
        rule: 'orsak-medel',
        function: 'Ställföreträdande / utbyte (i någons ställe)',
        governor: 'por',
        requireRuleIdentification: true,
        options: ['por', 'para'],
      },
    ],
    completedSentence: 'Estudio muchas horas para aprobar el examen final, pero hoy trabajé por mi compañero enfermo.',
    editorialNote: '"Para + infinitiv" anger målet eller avsikten med en handling ("i syfte att"). "Por" anger att man agerar i någons ställe eller till förmån för någon.',
    source: {
      lesson: 'E02 · Por och para',
      href: '/mer/por-och-para',
      section: 'Syfte kontra utbyte och ställföreträdare',
    },
  },
  {
    id: 'K-PP-05',
    category: 'por-para',
    level: 'B1',
    context: 'Du pratar om din studieplan under dygnet och deadline för projektet.',
    prompt: 'Me concentro mejor {{1}} la mañana, pero el informe tiene que estar listo {{2}} el próximo viernes.',
    targets: [
      {
        id: '1',
        cue: 'ungefärlig tid / del av dygnet',
        answer: 'por',
        acceptedAlternatives: ['Por'],
        rule: 'orsak-medel',
        function: 'Tidsrymd / ungefärlig tidpunkt under dygnet',
        governor: 'por',
        requireRuleIdentification: true,
        options: ['por', 'para'],
      },
      {
        id: '2',
        cue: 'deadline / fast tidsgräns',
        answer: 'para',
        acceptedAlternatives: ['Para'],
        rule: 'mal-mottagare',
        function: 'Slutpunkt / tidsgräns (deadline)',
        governor: 'para',
        requireRuleIdentification: true,
        options: ['por', 'para'],
      },
    ],
    completedSentence: 'Me concentro mejor por la mañana, pero el informe tiene que estar listo para el próximo viernes.',
    editorialNote: '"Por la mañana / tarde / noche" anger tid på dygnet; "para + tidpunkt" anger en absolut tidsfrist eller deadline.',
    source: {
      lesson: 'E02 · Por och para',
      href: '/mer/por-och-para',
      section: 'Temporala användningar av por och para',
    },
  },

  // ── FLER VERBREKTION ───────────────────────────────────────────────────────
  {
    id: 'K-VR-03',
    category: 'verbrektion',
    level: 'B1',
    context: 'Du berättar om nattens drömmar och dina tankar under dagen.',
    prompt: 'Anoche soñé {{1}} mi infancia en Granada y hoy no dejo de pensar {{2}} aquel hermoso viaje.',
    targets: [
      {
        id: '1',
        cue: 'preposition styrd av soñar',
        answer: 'con',
        acceptedAlternatives: ['Con'],
        rule: 'fast-verbrektion',
        function: 'Rektion: soñar con (drömma om)',
        governor: 'soñar',
        requireRuleIdentification: false,
        options: ['con', 'de', 'en', 'por'],
      },
      {
        id: '2',
        cue: 'preposition styrd av pensar',
        answer: 'en',
        acceptedAlternatives: ['En'],
        rule: 'fast-verbrektion',
        function: 'Rektion: pensar en (tänka på)',
        governor: 'pensar',
        requireRuleIdentification: false,
        options: ['con', 'de', 'en', 'por'],
      },
    ],
    completedSentence: 'Anoche soñé con mi infancia en Granada y hoy no dejo de pensar en aquel hermoso viaje.',
    editorialNote: 'På spanska heter det "soñar con" (drömma om) och "pensar en" (tänka på). Prepositionerna kan inte bytas ut!',
    source: {
      lesson: 'V10 · Verbkonstruktion',
      href: '/docs/verb/verbkonstruktion',
      section: 'Prepositioner efter kognitiva verb',
    },
  },
  {
    id: 'K-VR-04',
    category: 'verbrektion',
    level: 'B2',
    context: 'Du beklagar dig över tågförseningen och kommer ihåg nycklarna.',
    prompt: 'El tren tardó casi una hora {{1}} llegar y luego me acordé {{2}} que no llevaba las llaves.',
    targets: [
      {
        id: '1',
        cue: 'preposition styrd av tardar + tid',
        answer: 'en',
        acceptedAlternatives: ['En'],
        rule: 'fast-verbrektion',
        function: 'Rektion: tardar + tid + en + infinitiv (dröja / ta tid att göra)',
        governor: 'tardar',
        requireRuleIdentification: false,
        options: ['a', 'de', 'en', 'por'],
      },
      {
        id: '2',
        cue: 'preposition styrd av acordarse',
        answer: 'de',
        acceptedAlternatives: ['De'],
        rule: 'fast-verbrektion',
        function: 'Rektion: acordarse de (minnas / komma ihåg)',
        governor: 'acordarse',
        requireRuleIdentification: false,
        options: ['a', 'con', 'de', 'en'],
      },
    ],
    completedSentence: 'El tren tardó casi una hora en llegar y luego me acordé de que no llevaba las llaves.',
    editorialNote: '"Tardar en + infinitiv" betyder att dröja med att göra något. Pronominalverbet "acordarse de" kräver prepositionen "de" (till skillnad från transitiva "recordar" som inte tar preposition).',
    source: {
      lesson: 'V10 · Verbkonstruktion',
      href: '/docs/verb/verbkonstruktion',
      section: 'Acordarse de kontra recordar',
    },
  },

  // ── FÖRÄNDRINGSVERB (ATT BLI) ──────────────────────────────────────────────
  {
    id: 'K-FV-01',
    category: 'forandringsverb',
    level: 'B1',
    context: 'Du berättar om hur din vän reagerade när han fick oväntad uppmärksamhet.',
    prompt: 'Cuando la profesora le hizo la pregunta inesperada, él se {{1}} muy nervioso y se {{2}} completamente rojo.',
    targets: [
      {
        id: '1',
        cue: 'blev nervös (tillfälligt tillstånd/känsla i stunden)',
        answer: 'puso',
        acceptedAlternatives: ['Puso'],
        rule: 'forandring-tillstand',
        function: 'Tillfällig emotionell reaktion (ponerse + adjektiv)',
        governor: 'ponerse',
        requireRuleIdentification: true,
        options: ['puso', 'quedó', 'volvió', 'hizo'],
      },
      {
        id: '2',
        cue: 'blev röd (tillfällig fysisk fysiologisk förändring)',
        answer: 'puso',
        acceptedAlternatives: ['Puso'],
        rule: 'forandring-tillstand',
        function: 'Tillfällig fysisk/kroppslig förändring (ponerse rojo)',
        governor: 'ponerse',
        requireRuleIdentification: true,
        options: ['puso', 'quedó', 'volvió', 'hizo'],
      },
    ],
    completedSentence: 'Cuando la profesora le hizo la pregunta inesperada, él se puso muy nervioso y se puso completamente rojo.',
    editorialNote: '"Ponerse + adjektiv" uttrycker en snabb och övergående förändring i sinnestillstånd eller fysiskt utseende (ponerse rojo, ponerse nervioso, ponerse triste).',
    source: {
      lesson: 'V12 · Förändringsverb',
      href: '/docs/verb/forandringsverb',
      section: 'Ponerse för tillfälliga sinnestillstånd',
    },
  },
  {
    id: 'K-FV-02',
    category: 'forandringsverb',
    level: 'B1',
    context: 'Du berättar om reaktionen på en chockerande nyhet.',
    prompt: 'Al escuchar la noticia del accidente, ella se {{1}} sin palabras y se {{2}} pálida del susto.',
    targets: [
      {
        id: '1',
        cue: 'blev stum / mållös (kvarstående efterverkan / förlust)',
        answer: 'quedó',
        acceptedAlternatives: ['Quedó'],
        rule: 'forandring-resultat',
        function: 'Resultat med förlust av förmåga (quedarse sin palabras)',
        governor: 'quedarse',
        requireRuleIdentification: true,
        options: ['quedó', 'puso', 'volvió', 'hizo'],
      },
      {
        id: '2',
        cue: 'blev blek som ett bestående chockresultat',
        answer: 'quedó',
        acceptedAlternatives: ['puso', 'Quedó'],
        rule: 'forandring-resultat',
        function: 'Fysiologiskt resultat av en händelse (quedarse pálido)',
        governor: 'quedarse',
        requireRuleIdentification: true,
        options: ['quedó', 'puso', 'volvió', 'hizo'],
      },
    ],
    completedSentence: 'Al escuchar la noticia del accidente, ella se quedó sin palabras y se quedó pálida del susto.',
    editorialNote: '"Quedarse + adjektiv / prepositionsfras" markerar resultatet eller konsekvensen av en extern händelse, ofta förknippat med en förlust eller kvarstående chocktillstånd (quedarse mudo, ciego, sin blanca).',
    source: {
      lesson: 'V12 · Förändringsverb',
      href: '/docs/verb/forandringsverb',
      section: 'Quedarse för resultat och förlust',
    },
  },
  {
    id: 'K-FV-03',
    category: 'forandringsverb',
    level: 'B2',
    context: 'Du beskriver hur en gammal vän gradvis förändrade sin personlighet.',
    prompt: 'Con el paso de los años y las decepciones políticas, aquel hombre bondadoso se {{1}} muy desconfiado y casi se {{2}} loco.',
    targets: [
      {
        id: '1',
        cue: 'blev misstänksam (inre karaktärs- och personlighetsförändring)',
        answer: 'volvió',
        acceptedAlternatives: ['Volvió'],
        rule: 'forandring-karaktar',
        function: 'Djupgående karaktärsförändring (volverse desconfiado)',
        governor: 'volverse',
        requireRuleIdentification: true,
        options: ['volvió', 'puso', 'quedó', 'hizo'],
      },
      {
        id: '2',
        cue: 'blev galen (ofrivillig mental förändring)',
        answer: 'volvió',
        acceptedAlternatives: ['Volvió'],
        rule: 'forandring-karaktar',
        function: 'Mental omvandling (volverse loco)',
        governor: 'volverse',
        requireRuleIdentification: true,
        options: ['volvió', 'puso', 'quedó', 'hizo'],
      },
    ],
    completedSentence: 'Con el paso de los años y las decepciones políticas, aquel hombre bondadoso se volvió muy desconfiado y casi se volvió loco.',
    editorialNote: '"Volverse + adjektiv" betecknar en djupgående och ofta permanent förändring i någons psyke, beteende eller karaktär (volverse loco, cínico, desconfiado).',
    source: {
      lesson: 'V12 · Förändringsverb',
      href: '/docs/verb/forandringsverb',
      section: 'Volverse för personlighetsomvandling',
    },
  },
  {
    id: 'K-FV-04',
    category: 'forandringsverb',
    level: 'B2',
    context: 'Du berättar om en persons karriärval och nya kosthållning.',
    prompt: 'Tras muchos años de duro esfuerzo universitario se {{1}} médica, y el año pasado se {{2}} vegetariana por convicción.',
    targets: [
      {
        id: '1',
        cue: 'blev läkare (yrke genom medveten och målinriktad process)',
        answer: 'hizo',
        acceptedAlternatives: ['Hizo'],
        rule: 'forandring-process',
        function: 'Medveten yrkesmässig utveckling (hacerse médica)',
        governor: 'hacerse',
        requireRuleIdentification: true,
        options: ['hizo', 'puso', 'quedó', 'volvió'],
      },
      {
        id: '2',
        cue: 'blev vegetarian (ideologiskt/medvetet ställningstagande)',
        answer: 'hizo',
        acceptedAlternatives: ['Hizo'],
        rule: 'forandring-process',
        function: 'Medvetet val av livsåskådning eller vanor (hacerse vegetariana)',
        governor: 'hacerse',
        requireRuleIdentification: true,
        options: ['hizo', 'puso', 'quedó', 'volvió'],
      },
    ],
    completedSentence: 'Tras muchos años de duro esfuerzo universitario se hizo médica, y el año pasado se hizo vegetariana por convicción.',
    editorialNote: '"Hacerse + substantiv/adjektiv" används när förändringen är resultatet av ett aktivt, medvetet val eller en personlig strävan (hacerse abogado, rico, vegetariano, budista).',
    source: {
      lesson: 'V12 · Förändringsverb',
      href: '/docs/verb/forandringsverb',
      section: 'Hacerse för frivillig yrkes- och åskådningsförändring',
    },
  },

  // ── TEMPORALA SATSER (FRAMTID VS. VANA) ────────────────────────────────────
  {
    id: 'K-FK-01',
    category: 'framtid-konjunktiv',
    level: 'B1',
    context: 'Du kontrasterar vad du brukar göra varje dag mot vad du tänker göra i eftermiddag.',
    prompt: 'Normalmente te llamo en cuanto {{1}} a casa, pero esta tarde te avisaré en cuanto {{2}} la reunión.',
    targets: [
      {
        id: '1',
        cue: 'jag anländer (habituell handling / vardaglig vana)',
        answer: 'llego',
        acceptedAlternatives: ['Llego'],
        rule: 'vana-indikativ',
        function: 'Habituell presenshandling efter en cuanto (indikativ)',
        governor: 'en cuanto',
        requireRuleIdentification: true,
        options: ['llego', 'llegue'],
      },
      {
        id: '2',
        cue: 'mötet avslutas (framtida handling som ännu inte skett)',
        answer: 'termine',
        acceptedAlternatives: ['Termine'],
        rule: 'framtid-konjunktiv',
        function: 'Framtidssyftande tidsbisats efter en cuanto (konjunktiv presens)',
        governor: 'en cuanto',
        requireRuleIdentification: true,
        options: ['termina', 'termine'],
      },
    ],
    completedSentence: 'Normalmente te llamo en cuanto llego a casa, pero esta tarde te avisaré en cuanto termine la reunión.',
    editorialNote: 'Efter temporala konnektiver som "en cuanto" eller "cuando" krävs indikativ vid vanor/fakta ("llego"), men obligatorisk konjunktiv när handlingen ligger i framtiden ("termine").',
    source: {
      lesson: 'X062 · Temporala bisatser',
      href: '/docs/fordjupning/satstyper/temporala-och-modala-bisatser-framtidskravet-pa-konjunktiv',
      section: 'En cuanto och framtidsfokus',
    },
  },
  {
    id: 'K-FK-02',
    category: 'framtid-konjunktiv',
    level: 'B2',
    context: 'Projektledaren lovar att dela rapporten så fort resultaten är klara och innan tidsfristen går ut.',
    prompt: 'Tan pronto como {{1}} los datos definitivos, publicaremos el informe antes de que {{2}} el plazo legal.',
    targets: [
      {
        id: '1',
        cue: 'vi har (framtid efter tan pronto como)',
        answer: 'tengamos',
        acceptedAlternatives: ['Tengamos'],
        rule: 'framtid-konjunktiv',
        function: 'Framtida temporal bisats (tan pronto como + konjunktiv)',
        governor: 'tan pronto como',
        requireRuleIdentification: true,
        options: ['tenemos', 'tengamos'],
      },
      {
        id: '2',
        cue: 'tidsfristen löper ut (alltid konjunktiv efter antes de que)',
        answer: 'venza',
        acceptedAlternatives: ['Venza', 'expire'],
        rule: 'framtid-konjunktiv',
        function: 'Alltid konjunktiv efter antes de que (modal regel)',
        governor: 'antes de que',
        requireRuleIdentification: true,
        options: ['vence', 'venza'],
      },
    ],
    completedSentence: 'Tan pronto como tengamos los datos definitivos, publicaremos el informe antes de que venza el plazo legal.',
    editorialNote: '"Tan pronto como" kräver konjunktiv vid framtidssyftning ("tengamos"). Konjunktionen "antes de que" kräver alltid konjunktiv ("venza"), oavsett tidsplan och modus i huvudsatsen!',
    source: {
      lesson: 'B02 · Tidssatser och temporala konnektorer',
      href: '/docs/satser/tidssatser',
      section: 'Antes de que och obligatorisk konjunktiv',
    },
  },
];

export const KONSTRUKTION_CATEGORIES = (
  Object.keys(KONSTRUKTION_CATEGORY_DEFINITIONS) as KonstruktionCategoryKey[]
).map(key => ({
  key,
  label: KONSTRUKTION_CATEGORY_DEFINITIONS[key].label,
  description: KONSTRUKTION_CATEGORY_DEFINITIONS[key].description,
  count: KONSTRUKTION_ITEMS.filter(item => item.category === key).length,
}));
