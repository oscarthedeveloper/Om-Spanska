/**
 * Central site configuration for Om Spanska.
 * Keeps branding, URLs, defaults, and tools in one place.
 */

export const siteConfig = {
  name: 'Om Spanska',
  nameKebab: 'om-spanska',
  title: 'Om Spanska – En svensk ingång till det spanska',
  description:
    'Spansk grammatik på svenska – uttal, formlära, verbböjning, syntax och övningar. En öppen digital grammatika med interaktiva verktyg och lärstig.',
  url: process.env.NEXT_PUBLIC_SITE_URL || 'https://www.omspanska.se',
  languageOfInstruction: 'sv',
  targetLanguage: 'es',
  storagePrefix: 'omspanska:',
  schemaVersion: 1,
  defaultReadingMode: 'lattsam' as const, // 'lattsam' | 'rigoros'

  nav: [
    { label: 'Grammatik', href: '/grammatik' },
    { label: 'Öva', href: '/ovningar' },
    { label: 'Lärstigen', href: '/larstig' },
    { label: 'Blogg', href: '/blog' },
  ],

  tools: [
    {
      id: 'verbdrillen',
      title: 'Verbdrillen',
      href: '/verbdrillen',
      description: 'Böj 100 centrala spanska verb i ett eller alla tempus. Välj modus och skriv eller pussla.',
      tag: 'Verb & tempus',
    },
    {
      id: 'tabellpusslet',
      title: 'Tabellpusslet',
      href: '/tabellpusslet',
      description: 'Fyll spanska böjningstabeller genom att skriva eller placera pusselbitar. Artiklar, pronomen och adjektiv.',
      tag: 'Artiklar & pronomen',
    },
    {
      id: 'glosdrillen',
      title: 'Glosdrillen',
      href: '/glosdrillen',
      description: '750 centrala spanska ord och uttryck i 29 tematiska kortlekar.',
      tag: 'Ordförråd',
    },
    {
      id: 'konstruktionsdrillen',
      title: 'Konstruktionsdrillen',
      href: '/konstruktionsdrillen',
      description: 'Träna ser/estar, por/para, personligt a och verbrektion med grammatisk funktionsanalys.',
      tag: 'Val & rektion',
    },
    {
      id: 'meningsbygget',
      title: 'Meningsbygget',
      href: '/meningsbygget',
      description: 'Bygg spanska meningar med rätt placering av objektspronomen, gustar-fraser, frågor och konjunktiv.',
      tag: 'Syntax',
    },
  ],

  authoritativeSources: [
    {
      name: 'RAE / ASALE – Nueva gramática de la lengua española',
      url: 'https://www.rae.es/obras-academicas/gramatica',
      description: 'Auktoritativ panhispansk grammatikreferens för spansk morfologi, fonologi och syntax.',
    },
    {
      name: 'Diccionario panhispánico de dudas (RAE)',
      url: 'https://www.rae.es/dpd/',
      description: 'Normativ referens för konstruktionsval, rektion, betoning och språkbruk i Spanien och Spanskamerika.',
    },
    {
      name: 'Instituto Cervantes – Plan curricular',
      url: 'https://cvc.cervantes.es/ensenanza/biblioteca_ele/plan_curricular/',
      description: 'CEFR-kalibrering (A1–C2) för kommunikativa mål och grammatisk progression i spanska.',
    },
  ],
};

export function absoluteUrl(pathname = ''): string {
  if (!pathname) return siteConfig.url;
  if (pathname.startsWith('http')) return pathname;
  return `${siteConfig.url.replace(/\/$/, '')}/${pathname.replace(/^\//, '')}`;
}
