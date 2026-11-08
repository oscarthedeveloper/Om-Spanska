/**
 * Meningsbygget data – övningar i spansk syntax och ordföljd:
 * - objektspronomen: Placering av enkla och dubbla objektspronomen (framför böjt verb / vidhängt infinitiv) och negation
 * - gustar: Konstruktioner med gustar, encantar, doler, interesar och faltar
 * - fragor: Ordföljd i frågor (frågeord + verb + subjekt) och utrop
 * - konjunktiv: Huvudsats + que + konjunktiv i bisats
 */

export type SyntaxTheme =
  | 'objektspronomen'
  | 'gustar'
  | 'fragor'
  | 'konjunktiv'
  | 'dislokation'
  | 'relativ';

export type SyntaxExercise = {
  id: string;
  theme: SyntaxTheme;
  instruction: string;
  swedishMeaning: string;
  chunks: string[];
  acceptableOrders: string[][];
  explanation: string;
};

export const SYNTAX_EXERCISES: SyntaxExercise[] = [
  // ── 1. OBJEKTSPRONOMEN & NEGATION ──────────────────────────────────────────
  {
    id: 'syn-obj-01',
    theme: 'objektspronomen',
    instruction: 'Placera negationen och det dubbla objektspronomenet på rätt plats framför verbet.',
    swedishMeaning: 'Jag ger den inte till henne idag.',
    chunks: ['no', 'se lo', 'doy', 'hoy'],
    acceptableOrders: [
      ['no', 'se lo', 'doy', 'hoy'],
      ['hoy', 'no', 'se lo', 'doy'],
    ],
    explanation: 'På spanska står "no" först, därefter objektspronomenen ("se lo" = indirekt + direkt objekt) direkt framför det böjda verbet ("doy").',
  },
  {
    id: 'syn-obj-02',
    theme: 'objektspronomen',
    instruction: 'Bygg meningen med hjälpverbet "quiero" och infinitiven "explicar".',
    swedishMeaning: 'Jag vill förklara det för dig nu.',
    chunks: ['te lo', 'quiero', 'explicar', 'ahora'],
    acceptableOrders: [
      ['te lo', 'quiero', 'explicar', 'ahora'],
      ['ahora', 'te lo', 'quiero', 'explicar'],
    ],
    explanation: 'Vid hjälpverb + infinitiv kan objektspronomenen ("te lo") placeras samlade direkt framför det böjda verbet ("quiero").',
  },
  {
    id: 'syn-obj-03',
    theme: 'objektspronomen',
    instruction: 'Ordna leden i en nekad mening med reflexivt verb.',
    swedishMeaning: 'Min bror stiger aldrig upp tidigt på söndagar.',
    chunks: ['Mi hermano', 'nunca', 'se levanta', 'temprano los domingos.'],
    acceptableOrders: [
      ['Mi hermano', 'nunca', 'se levanta', 'temprano los domingos.'],
    ],
    explanation: 'När "nunca" står före verbet behövs inget "no", och det reflexiva pronomenet "se" hålls omedelbart framför det böjda verbet "levanta".',
  },
  {
    id: 'syn-obj-04',
    theme: 'objektspronomen',
    instruction: 'Sätt ihop meningen där både indirekt och direkt objekt föregår perfektformen.',
    swedishMeaning: 'Vi har redan skickat dem (breven) till honom.',
    chunks: ['ya', 'se las', 'hemos enviado', 'a él'],
    acceptableOrders: [
      ['ya', 'se las', 'hemos enviado', 'a él'],
      ['a él', 'ya', 'se las', 'hemos enviado'],
    ],
    explanation: 'I sammansatta tempus (perfekt: "hemos enviado") får ingenting skilja hjälpverbet "haber" från participet – pronomenen ("se las") står före "hemos".',
  },
  {
    id: 'syn-obj-05',
    theme: 'objektspronomen',
    instruction: 'Bygg en nekande uppmaning (negativ imperativ) med objektspronomen.',
    swedishMeaning: 'Säg det inte till mig nu!',
    chunks: ['¡No', 'me', 'lo', 'digas ahora!'],
    acceptableOrders: [
      ['¡No', 'me', 'lo', 'digas ahora!'],
    ],
    explanation: 'Vid nekande imperativ ("no digas") måste objektspronomenen stå lösa framför verbet i ordningen indirekt ("me") + direkt ("lo").',
  },
  {
    id: 'syn-obj-06',
    theme: 'objektspronomen',
    instruction: 'Placera tidsuttrycket, negationen, objektspronomenet och verbet.',
    swedishMeaning: 'Igår köpte jag den (boken) inte.',
    chunks: ['ayer', 'no', 'lo', 'compré'],
    acceptableOrders: [
      ['ayer', 'no', 'lo', 'compré'],
      ['no', 'lo', 'compré', 'ayer'],
    ],
    explanation: 'Negationen "no" står alltid före objektspronomenet "lo", som i sin tur står omedelbart före det böjda verbet "compré".',
  },

  // ── 2. GUSTAR-KONSTRUKTIONER ───────────────────────────────────────────────
  {
    id: 'syn-gus-01',
    theme: 'gustar',
    instruction: 'Bygg meningen med betonad dativfras inledningsvis och grammatiskt subjekt sist.',
    swedishMeaning: 'Mina vänner tycker mycket om att resa.',
    chunks: ['A mis amigos', 'les', 'gusta mucho', 'viajar.'],
    acceptableOrders: [
      ['A mis amigos', 'les', 'gusta mucho', 'viajar.'],
    ],
    explanation: 'När "A mis amigos" inleder meningen måste det obetonade dativpronomenet "les" ändå vara med framför "gusta". Infinitiven "viajar" är grammatiskt subjekt.',
  },
  {
    id: 'syn-gus-02',
    theme: 'gustar',
    instruction: 'Ordna en nekad gustar-mening med ett substantiv i plural som subjekt.',
    swedishMeaning: 'Elena tycker inte om skräckfilmer.',
    chunks: ['A Elena', 'no', 'le gustan', 'las películas de terror.'],
    acceptableOrders: [
      ['A Elena', 'no', 'le gustan', 'las películas de terror.'],
    ],
    explanation: 'Negationen "no" placeras efter "A Elena" men direkt före dativpronomenet "le". Verbet står i plural ("gustan") eftersom "las películas" är subjekt.',
  },
  {
    id: 'syn-gus-03',
    theme: 'gustar',
    instruction: 'Bygg frågan med "doler" (att göra ont).',
    swedishMeaning: 'Har du fortfarande ont i huvudet?',
    chunks: ['¿Todavía', 'te', 'duele', 'la cabeza?'],
    acceptableOrders: [
      ['¿Todavía', 'te', 'duele', 'la cabeza?'],
    ],
    explanation: 'Vid "doler" är kroppsdelen ("la cabeza", med bestämd artikel) grammatiskt subjekt och personen ("te") indirekt objekt.',
  },
  {
    id: 'syn-gus-04',
    theme: 'gustar',
    instruction: 'Ordna leden med verbet "encantar" i plural.',
    swedishMeaning: 'Vi älskar de här gamla spanska sångerna.',
    chunks: ['A nosotros', 'nos', 'encantan', 'estas canciones antiguas.'],
    acceptableOrders: [
      ['A nosotros', 'nos', 'encantan', 'estas canciones antiguas.'],
    ],
    explanation: '"Estas canciones antiguas" är i plural och styr därför verbformen "encantan", medan "nos" visar vem som upplever känslan.',
  },
  {
    id: 'syn-gus-05',
    theme: 'gustar',
    instruction: 'Bygg meningen med "faltar" (att saknas / fattas).',
    swedishMeaning: 'Vi saknar bara två biljetter till tåget.',
    chunks: ['Solo', 'nos', 'faltan', 'dos billetes para el tren.'],
    acceptableOrders: [
      ['Solo', 'nos', 'faltan', 'dos billetes para el tren.'],
    ],
    explanation: 'På spanska är det biljetterna ("dos billetes") som saknas för oss ("nos faltan").',
  },

  // ── 3. FRÅGOR & ORDFÖLJD ───────────────────────────────────────────────────
  {
    id: 'syn-fra-01',
    theme: 'fragor',
    instruction: 'Bygg frågan med frågeord först, följt av verb och subjekt.',
    swedishMeaning: 'Vart reste dina föräldrar förra sommaren?',
    chunks: ['¿Adónde', 'viajaron', 'tus padres', 'el verano pasado?'],
    acceptableOrders: [
      ['¿Adónde', 'viajaron', 'tus padres', 'el verano pasado?'],
    ],
    explanation: 'Efter ett frågeord ("¿Adónde") har spanskan omvänd ordföljd: verbet ("viajaron") står före subjektet ("tus padres").',
  },
  {
    id: 'syn-fra-02',
    theme: 'fragor',
    instruction: 'Bygg en fråga som inleds med en preposition framför frågeordet.',
    swedishMeaning: 'Vem pratar din syster med i telefon?',
    chunks: ['¿Con quién', 'habla', 'tu hermana', 'por teléfono?'],
    acceptableOrders: [
      ['¿Con quién', 'habla', 'tu hermana', 'por teléfono?'],
    ],
    explanation: 'På spanska kan en preposition aldrig lämnas sist i en fråga – den måste stå allra först tillsammans med frågeordet ("¿Con quién...").',
  },
  {
    id: 'syn-fra-03',
    theme: 'fragor',
    instruction: 'Ordna frågan med "cuántos" + substantiv.',
    swedishMeaning: 'Hur många länder i Sydamerika har ni besökt?',
    chunks: ['¿Cuántos países', 'de Sudamérica', 'habéis visitado', 'vosotros?'],
    acceptableOrders: [
      ['¿Cuántos países', 'de Sudamérica', 'habéis visitado', 'vosotros?'],
    ],
    explanation: 'Frågefrasen "¿Cuántos países de Sudamérica" följs direkt av hela verbformen "habéis visitado" före subjektet.',
  },
  {
    id: 'syn-fra-04',
    theme: 'fragor',
    instruction: 'Bygg frågan med "por qué" (i två ord med accent).',
    swedishMeaning: 'Varför kom tåget inte i tid imorse?',
    chunks: ['¿Por qué', 'no llegó', 'el tren', 'a tiempo esta mañana?'],
    acceptableOrders: [
      ['¿Por qué', 'no llegó', 'el tren', 'a tiempo esta mañana?'],
    ],
    explanation: 'Efter "¿Por qué" kommer negationen och verbet ("no llegó") före subjektet ("el tren").',
  },

  // ── 4. KONJUNKTIV & BISATSER ───────────────────────────────────────────────
  {
    id: 'syn-kon-01',
    theme: 'konjunktiv',
    instruction: 'Bygg meningen med viljeyttring i huvudsatsen + que + konjunktiv i bisatsen.',
    swedishMeaning: 'Jag hoppas att du får en trevlig resa imorgon.',
    chunks: ['Espero', 'que', 'tengas', 'un buen viaje mañana.'],
    acceptableOrders: [
      ['Espero', 'que', 'tengas', 'un buen viaje mañana.'],
    ],
    explanation: 'Verbet "esperar" uttrycker en önskan om en annan person och styr därför konjunktiv ("tengas") efter konjunktionen "que".',
  },
  {
    id: 'syn-kon-02',
    theme: 'konjunktiv',
    instruction: 'Ordna bisatsen efter det opersonliga uttrycket "Es importante".',
    swedishMeaning: 'Det är viktigt att vi alla kommer i tid.',
    chunks: ['Es importante', 'que', 'todos', 'lleguemos a tiempo.'],
    acceptableOrders: [
      ['Es importante', 'que', 'todos', 'lleguemos a tiempo.'],
    ],
    explanation: 'Värderande opersonliga uttryck som "Es importante que..." utlöser presens konjunktiv ("lleguemos").',
  },
  {
    id: 'syn-kon-03',
    theme: 'konjunktiv',
    instruction: 'Bygg tidsbisatsen som syftar på framtiden med "cuando".',
    swedishMeaning: 'Ring mig när du kommer fram till stationen.',
    chunks: ['llámame', 'cuando', 'llegues', 'a la estación'],
    acceptableOrders: [
      ['llámame', 'cuando', 'llegues', 'a la estación'],
      ['cuando', 'llegues', 'a la estación', 'llámame'],
    ],
    explanation: 'Efter tidsuttrycket "cuando" används konjunktiv ("llegues") när handlingen ligger i framtiden och ännu inte har inträffat.',
  },
  {
    id: 'syn-kon-04',
    theme: 'konjunktiv',
    instruction: 'Ordna villkorsmeningen i orealiserbar nutid (imperfekt konjunktiv + konditionalis).',
    swedishMeaning: 'Om jag hade mer tid skulle jag studera i Madrid.',
    chunks: ['Si', 'tuviera', 'más tiempo,', 'estudiaría en Madrid.'],
    acceptableOrders: [
      ['Si', 'tuviera', 'más tiempo,', 'estudiaría en Madrid.'],
    ],
    explanation: 'I hypotetiska si-satser om nutiden står bisatsen efter "si" i imperfekt konjunktiv ("tuviera") och huvudsatsen i konditionalis ("estudiaría").',
  },
  {
    id: 'syn-kon-05',
    theme: 'konjunktiv',
    instruction: 'Bygg meningen med "para que" (för att / så att).',
    swedishMeaning: 'Jag förklarar regeln långsamt så att alla ska förstå den.',
    chunks: ['Explico la regla despacio', 'para que', 'todos', 'la entiendan.'],
    acceptableOrders: [
      ['Explico la regla despacio', 'para que', 'todos', 'la entiendan.'],
    ],
    explanation: 'Avsiktskonjunktionen "para que" följs alltid av konjunktiv ("entiendan").',
  },
  {
    id: 'syn-kon-06',
    theme: 'konjunktiv',
    instruction: 'Konstruera meningen med känslouttryck och korrekt prepositionsstyrning (undvik queísmo).',
    swedishMeaning: 'Jag är glad att du har kommit till festen ikväll.',
    chunks: ['me alegro de', 'que hayas venido', 'a la fiesta', 'esta noche'],
    acceptableOrders: [
      ['me alegro de', 'que hayas venido', 'a la fiesta', 'esta noche'],
      ['esta noche', 'me alegro de', 'que hayas venido', 'a la fiesta'],
    ],
    explanation: 'Pronominalverbet "alegrarse de" kräver prepositionen "de" framför bisatsen (att utelämna den är queísmo) och styr konjunktiv ("hayas venido").',
  },
  {
    id: 'syn-kon-07',
    theme: 'konjunktiv',
    instruction: 'Bygg en mening med tvivel och nekad visshet.',
    swedishMeaning: 'Vi tvivlar på att de känner till hela sanningen om frågan.',
    chunks: ['Dudamos de', 'que ellos sepan', 'toda la verdad', 'sobre el asunto.'],
    acceptableOrders: [
      ['Dudamos de', 'que ellos sepan', 'toda la verdad', 'sobre el asunto.'],
    ],
    explanation: '"Dudar (de) que" uttrycker osäkerhet och epistemisk reservation och styr konjunktivform av verbet saber ("sepan").',
  },
  {
    id: 'syn-kon-08',
    theme: 'konjunktiv',
    instruction: 'Ordna en tidsbisats med "en cuanto" som syftar på en framtida handling.',
    swedishMeaning: 'Så fort vi avslutar mötet skickar jag protokollet till dig.',
    chunks: ['en cuanto', 'terminemos la reunión', 'te enviaré', 'el acta por correo'],
    acceptableOrders: [
      ['en cuanto', 'terminemos la reunión', 'te enviaré', 'el acta por correo'],
      ['te enviaré', 'el acta por correo', 'en cuanto', 'terminemos la reunión'],
    ],
    explanation: '"En cuanto" fungerar som en temporal konjunktion och kräver konjunktiv ("terminemos") när huvudsatsen refererar till en ännu inte inträffad handling.',
  },

  // ── 5. KLITISK DISLOKATION & INFORMATIONSSTRUKTUR (C1/C2) ───────────────────
  {
    id: 'syn-dis-01',
    theme: 'dislokation',
    instruction: 'Konstruera en klitisk vänsterdislokation (CLLD) med personobjektet "A María".',
    swedishMeaning: 'María har jag inte sett idag på fakulteten.',
    chunks: ['a María', 'no la he visto hoy', 'en la facultad'],
    acceptableOrders: [
      ['a María', 'no la he visto hoy', 'en la facultad'],
      ['en la facultad', 'a María', 'no la he visto hoy'],
    ],
    explanation: 'När ett bestämt personobjekt ställs först i meningen som tema (klitisk vänsterdislokation) kräver spansk syntax obligatoriskt att det återupptas med ett klitiskt pronomen ("la").',
  },
  {
    id: 'syn-dis-02',
    theme: 'dislokation',
    instruction: 'Bygg meningen med topikaliserat direkt sakobjekt och efterställt subjektsfokus.',
    swedishMeaning: 'Det där problemet löste vi själva igår.',
    chunks: ['ese problema', 'ya lo resolvimos', 'nosotros', 'ayer'],
    acceptableOrders: [
      ['ese problema', 'ya lo resolvimos', 'nosotros', 'ayer'],
      ['ayer', 'ese problema', 'ya lo resolvimos', 'nosotros'],
    ],
    explanation: 'Det framflyttade sakobjektet "Ese problema" återupptas obligatoriskt av "lo", och subjektet "nosotros" placeras i fokusposition efter verbet.',
  },
  {
    id: 'syn-dis-03',
    theme: 'dislokation',
    instruction: 'Ordna leden i en sats med både dubbla pronomen och efterställt förtydligande.',
    swedishMeaning: 'Bilen lånade jag ut till min bror i helgen.',
    chunks: ['el coche', 'se lo presté', 'a mi hermano', 'el fin de semana'],
    acceptableOrders: [
      ['el coche', 'se lo presté', 'a mi hermano', 'el fin de semana'],
      ['el fin de semana', 'el coche', 'se lo presté', 'a mi hermano'],
    ],
    explanation: 'Både sakobjektet ("el coche" → "lo") och mottagaren ("a mi hermano" → "se") representeras i det klitiska klustret ("se lo") framför verbet.',
  },
  {
    id: 'syn-dis-04',
    theme: 'dislokation',
    instruction: 'Placera subjektet i kontrastiv fokusposition i en VOS-ordföljd.',
    swedishMeaning: 'Det var María som köpte tidningen imorse (inte Juan).',
    chunks: ['compró el periódico', 'María', 'por la mañana'],
    acceptableOrders: [
      ['compró el periódico', 'María', 'por la mañana'],
      ['por la mañana', 'compró el periódico', 'María'],
    ],
    explanation: 'I spansk informationsstruktur markeras kontrastivt nyhetsfokus genom att subjektet ("María") placeras sist i nexus (efter objektet) i stället för först.',
  },

  // ── 6. RELATIVSATSER & FÖRBINDELSER ─────────────────────────────────────────
  {
    id: 'syn-rel-01',
    theme: 'relativ',
    instruction: 'Bygg en relativsats med det possessiva relativpronomenet "cuyo".',
    swedishMeaning: 'Författaren vars bok vi läste kommer på besök imorgon.',
    chunks: ['el autor', 'cuyo libro leímos', 'vendrá a visitarnos', 'mañana'],
    acceptableOrders: [
      ['el autor', 'cuyo libro leímos', 'vendrá a visitarnos', 'mañana'],
      ['mañana', 'el autor', 'cuyo libro leímos', 'vendrá a visitarnos'],
    ],
    explanation: '"Cuyo" fungerar som ett possessivt relativpronomen och kongruerar i genus och numerus med substantivet som följer direkt efter ("libro" = maskulinum singular).',
  },
  {
    id: 'syn-rel-02',
    theme: 'relativ',
    instruction: 'Placera den prepositionella relativsatsen med "en la que" på rätt plats.',
    swedishMeaning: 'Staden där jag växte upp ligger i Andalusien.',
    chunks: ['La ciudad', 'en la que crecí', 'está situada', 'en Andalucía.'],
    acceptableOrders: [
      ['La ciudad', 'en la que crecí', 'está situada', 'en Andalucía.'],
    ],
    explanation: 'Efter prepositioner med tvåledade relativpronomen ("en la que") krävs bestämd artikel som kongruerar med korrelatet ("la ciudad").',
  },
  {
    id: 'syn-rel-03',
    theme: 'relativ',
    instruction: 'Ordna relativsatsen med personobjekt efter prepositionen "a".',
    swedishMeaning: 'Studenterna som du hjälpte klarade tentamen utan problem.',
    chunks: ['los alumnos', 'a quienes ayudaste', 'aprobaron el examen', 'sin problemas'],
    acceptableOrders: [
      ['los alumnos', 'a quienes ayudaste', 'aprobaron el examen', 'sin problemas'],
      ['sin problemas', 'aprobaron el examen', 'los alumnos', 'a quienes ayudaste'],
    ],
    explanation: 'När korrelatet är personer och relativpronomenet föregås av en preposition används "quien / quienes" ("a quienes ayudaste").',
  },
];
