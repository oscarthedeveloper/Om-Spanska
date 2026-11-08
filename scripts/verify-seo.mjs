#!/usr/bin/env node

/**
 * verify-seo.mjs
 * Automatiserat verifieringsskript för SEO-arkitektur, omdirigeringar,
 * sitemap, robots.txt och metadata.
 */

import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
let errors = 0;
let warnings = 0;

function ok(msg) {
  console.log(`  \x1b[32m✔\x1b[0m ${msg}`);
}

function fail(msg) {
  console.error(`  \x1b[31m✖ ERROR:\x1b[0m ${msg}`);
  errors++;
}

function warn(msg) {
  console.warn(`  \x1b[33m▲ WARN:\x1b[0m ${msg}`);
  warnings++;
}

console.log('\n🔍 Startar SEO- och omdirigeringsverifiering för Om Spanska...\n');

// ── 1. Samla alla giltiga rutter i applikationen ───────────────────────

console.log('1. Inventerar interna giltiga rutter...');

const validRoutes = new Set([
  '/',
  '/grammatik',
  '/larstig',
  '/framsteg',
  '/repetition',
  '/blog',
  '/ovningar',
  '/verbdrillen',
  '/tabellpusslet',
  '/glosdrillen',
  '/konstruktionsdrillen',
  '/meningsbygget',
  '/kontakt',
  '/tack',
]);

function walkMdx(dir) {
  const out = [];
  if (!fs.existsSync(dir)) return out;
  for (const e of fs.readdirSync(dir, {withFileTypes: true})) {
    const full = path.join(dir, e.name);
    if (e.isDirectory()) out.push(...walkMdx(full));
    else if (e.name.endsWith('.mdx')) out.push(full);
  }
  return out;
}

function parseMdxFrontmatter(file) {
  const raw = fs.readFileSync(file, 'utf8');
  const m = raw.match(/^---\n([\s\S]*?)\n---\n/);
  if (!m) return {};
  const data = {};
  for (const line of m[1].split('\n')) {
    const kv = line.match(/^([A-Za-z0-9_-]+):\s*(.*)$/);
    if (!kv) continue;
    let v = kv[2].trim();
    if ((v.startsWith("'") && v.endsWith("'")) || (v.startsWith('"') && v.endsWith('"'))) {
      v = v.slice(1, -1).replace(/''/g, "'");
    }
    data[kv[1]] = v;
  }
  return data;
}

// Docs
for (const file of walkMdx(path.join(ROOT, 'content', 'docs'))) {
  const fm = parseMdxFrontmatter(file);
  if (fm.slug) {
    const r = `/docs${fm.slug.startsWith('/') ? '' : '/'}${fm.slug}`;
    validRoutes.add(r);
  }
}

// Mer
for (const file of walkMdx(path.join(ROOT, 'content', 'mer'))) {
  const fm = parseMdxFrontmatter(file);
  if (fm.slug) {
    const r = `/mer${fm.slug.startsWith('/') ? '' : '/'}${fm.slug}`;
    validRoutes.add(r);
  }
}

// Blog
for (const file of walkMdx(path.join(ROOT, 'content', 'blog'))) {
  const fm = parseMdxFrontmatter(file);
  const baseName = path.basename(file, '.mdx').replace(/^\d{4}-\d{2}-\d{2}-/, '');
  const slug = fm.slug || baseName;
  validRoutes.add(`/blog/${slug}`);
}

ok(`Totalt ${validRoutes.size} giltiga kanoniska rutter identifierade.`);

// ── 2. Verifiera netlify.toml omdirigeringar ───────────────────────────

console.log('\n2. Granskar netlify.toml omdirigeringar...');

const netlifyToml = fs.readFileSync(path.join(ROOT, 'netlify.toml'), 'utf8');
const redirectRegex = /\[\[redirects\]\]\s+from\s*=\s*"([^"]+)"\s+to\s*=\s*"([^"]+)"(?:\s+status\s*=\s*(\d+))?(?:\s+force\s*=\s*(true|false))?/g;

let match;
const redirects = [];
while ((match = redirectRegex.exec(netlifyToml)) !== null) {
  redirects.push({
    from: match[1],
    to: match[2],
    status: match[3] || '301',
    force: match[4] === 'true',
  });
}

ok(`Hittade ${redirects.length} omdirigeringsregler i netlify.toml.`);

// Kontrollera att inte /docs/adverb/tidsadverb omdirigeras bort från sig själv
const tidsadverbRedirect = redirects.find(r => r.from === '/docs/adverb/tidsadverb');
if (tidsadverbRedirect) {
  fail(`/docs/adverb/tidsadverb omdirigeras fortfarande till ${tidsadverbRedirect.to}! Det ska vara en aktiv 200-sida.`);
} else {
  ok('/docs/adverb/tidsadverb omdirigeras inte bort (korrekt bevarad som 200-resurs).');
}

// Kontrollera att alla mål-URL:er i netlify.toml är giltiga och att det inte finns självomdirigeringsloopar
for (const r of redirects) {
  if (r.from === r.to) {
    fail(`Självrefererande omdirigeringsloop detekterad: ${r.from} -> ${r.to}`);
  }

  // Kontrollera att måladressen existerar i appen
  const normalizedTo = r.to.replace(/\/$/, '');
  if (!validRoutes.has(normalizedTo)) {
    fail(`Omdirigering ${r.from} pekar på en icke-existerande mål-URL: ${r.to}`);
  }
}
ok('Alla netlify.toml omdirigeringar pekar på giltiga 200-rutter utan loopar.');

// Verifiera att de kritiska GSC 404-adresserna har aktiva regler
const requiredGscRedirects = [
  {from: '/docs/Verb/Verb%20som%20gustar', target: '/docs/verb/verb-som-gustar'},
  {from: '/docs/Verb/Tempus/Pluskvamperfekt', target: '/docs/verb/tempus/pluskvamperfekt'},
  {from: '/docs/Grunder%20%26%20uttal/Ordf%C3%B6r%C3%A4ndringar/', target: '/docs/grunder/ordforandringar'},
  {from: '/docs/Adjektiv/%C3%8Dsimo/', target: '/docs/adjektiv/isimo'},
  {from: '/docs/Prepositioner/Tidsuttryck', target: '/docs/adverb/tidsadverb'},
  {from: '/docs/Adverb/Aqu%C3%AD%2C%20all%C3%AD%2C%20ah%C3%AD/', target: '/docs/adverb/aqui-alli-ahi'},
  {from: '/docs/Adverb/Muy%20%26%20mucho/', target: '/docs/adverb/muy-mucho'},
  {from: '/docs/Grunder%20%26%20uttal/Uttal/', target: '/docs/grunder/uttal'},
  {from: '/docs/Pronomen/Objektspronomen%20tillsammans', target: '/docs/pronomen/objektspronomen-tillsammans'},
  {from: '/docs/Prepositioner/Personligt%20a', target: '/docs/prepositioner/personligt-a'},
  {from: '/docs/Verb/Tempus/Preteritum%20eller%20imperfekt', target: '/docs/verb/tempus/preteritum-eller-imperfekt'},
];

for (const req of requiredGscRedirects) {
  const found = redirects.find(r => r.from === req.from);
  if (!found) {
    fail(`Saknar nödvändig omdirigering för historisk 404: ${req.from}`);
  } else if (found.to !== req.target) {
    fail(`Omdirigering för ${req.from} har fel mål: ${found.to} (förväntades ${req.target})`);
  }
}
ok('Alla 11 prioriterade GSC 404-källadresser omdirigeras korrekt.');

// ── 3. Verifiera sitemap och robots.txt ────────────────────────────────

console.log('\n3. Granskar sitemap och robots.txt...');

const sitemapContent = fs.readFileSync(path.join(ROOT, 'app', 'sitemap.ts'), 'utf8');
if (sitemapContent.includes("'/framsteg'") || sitemapContent.includes('"/framsteg"')) {
  fail("Sitemap innehåller fortfarande '/framsteg' som saknar självständigt sökvärde.");
} else {
  ok("'/framsteg' är korrekt exkluderat från sitemap.");
}

if (sitemapContent.includes("'/repetition'") || sitemapContent.includes('"/repetition"')) {
  fail("Sitemap innehåller fortfarande '/repetition' som saknar självständigt sökvärde.");
} else {
  ok("'/repetition' är korrekt exkluderat från sitemap.");
}

const robotsContent = fs.readFileSync(path.join(ROOT, 'app', 'robots.ts'), 'utf8');
if (robotsContent.includes("'/tack'") || robotsContent.includes('"/tack"')) {
  fail("robots.ts blockerar '/tack'. Det förhindrar sökmotorer från att läsa sidans noindex-tagg!");
} else {
  ok("'/tack' är inte blockerat i robots.txt (sökmotorer kan läsa noindex).");
}

const framstegPage = fs.readFileSync(path.join(ROOT, 'app', 'framsteg', 'page.tsx'), 'utf8');
if (!framstegPage.includes('robots') || !framstegPage.includes('index: false')) {
  fail('/framsteg saknar noindex-direktiv!');
} else {
  ok('/framsteg har noindex deklarerat.');
}

const repetitionPage = fs.readFileSync(path.join(ROOT, 'app', 'repetition', 'page.tsx'), 'utf8');
if (!repetitionPage.includes('robots') || !repetitionPage.includes('index: false')) {
  fail('/repetition saknar noindex-direktiv!');
} else {
  ok('/repetition har noindex deklarerat.');
}

// ── 4. Verifiera strukturerad data (JSON-LD) ──────────────────────────

console.log('\n4. Granskar strukturerad data (JSON-LD)...');

const layoutContent = fs.readFileSync(path.join(ROOT, 'app', 'layout.tsx'), 'utf8');
if (layoutContent.includes('application/ld+json') && layoutContent.includes('WebSite')) {
  ok('WebSite JSON-LD strukturdata finns i app/layout.tsx.');
} else {
  fail('Saknar WebSite JSON-LD strukturdata i app/layout.tsx.');
}

const docPageContent = fs.readFileSync(path.join(ROOT, 'app', 'docs', '[...slug]', 'page.tsx'), 'utf8');
if (docPageContent.includes('application/ld+json') && docPageContent.includes('BreadcrumbList')) {
  ok('BreadcrumbList JSON-LD strukturdata finns i app/docs/[...slug]/page.tsx.');
} else {
  fail('Saknar BreadcrumbList JSON-LD i app/docs/[...slug]/page.tsx.');
}

const merPageContent = fs.readFileSync(path.join(ROOT, 'app', 'mer', '[...slug]', 'page.tsx'), 'utf8');
if (merPageContent.includes('application/ld+json') && merPageContent.includes('BreadcrumbList')) {
  ok('BreadcrumbList JSON-LD strukturdata finns i app/mer/[...slug]/page.tsx.');
} else {
  fail('Saknar BreadcrumbList JSON-LD i app/mer/[...slug]/page.tsx.');
}

// ── 5. Verifiera Metadata & seoTitle / seoDescription ─────────────────

console.log('\n5. Granskar titlar, beskrivningar och varumärkessuffix...');

const priorityPages = [
  {file: 'content/docs/Verb/Tempus/Perfekt.mdx', name: 'Perfekt'},
  {file: 'content/docs/Verb/Tempus/Preteritum.mdx', name: 'Preteritum'},
  {file: 'content/docs/Verb/Tempus/Imperfekt.mdx', name: 'Imperfekt'},
  {file: 'content/docs/Verb/Tempus/Presens.mdx', name: 'Presens'},
  {file: 'content/docs/Grunder & uttal/Alfabet.mdx', name: 'Alfabetet'},
  {file: 'content/docs/Pronomen/Personliga pronomen.mdx', name: 'Personliga pronomen'},
  {file: 'content/mer/Ser och estar.mdx', name: 'Ser och estar'},
  {file: 'content/mer/Por och para.mdx', name: 'Por och para'},
];

for (const p of priorityPages) {
  const full = path.join(ROOT, p.file);
  const fm = parseMdxFrontmatter(full);

  if (!fm.seoTitle) {
    fail(`${p.name} (${p.file}) saknar seoTitle!`);
  } else {
    if (fm.seoTitle.includes('Om Spanska')) {
      fail(`${p.name} seoTitle innehåller varumärkessuffix '${fm.seoTitle}' (layoutens template lägger till detta och skapar dubbel branding)!`);
    } else {
      ok(`${p.name}: seoTitle='${fm.seoTitle}'`);
    }
  }

  if (!fm.seoDescription) {
    fail(`${p.name} (${p.file}) saknar seoDescription!`);
  } else {
    ok(`${p.name}: seoDescription='${fm.seoDescription}'`);
  }

  // Kontrollera även motsvarande content_lattsam-fil
  const lattsamFile = full.replace('/content/', '/content_lattsam/');
  if (fs.existsSync(lattsamFile)) {
    const lattsamFm = parseMdxFrontmatter(lattsamFile);
    if (!lattsamFm.seoTitle) {
      fail(`${p.name} i content_lattsam saknar seoTitle!`);
    }
    if (!lattsamFm.seoDescription) {
      fail(`${p.name} i content_lattsam saknar seoDescription!`);
    }
  }
}

// Global kontroll: säkerställ att INGEN mdx-fil i content/ eller content_lattsam/ har 'Om Spanska' i seoTitle
const allMdx = [...walkMdx(path.join(ROOT, 'content')), ...walkMdx(path.join(ROOT, 'content_lattsam'))];
let totalSeoTitles = 0;
for (const file of allMdx) {
  const fm = parseMdxFrontmatter(file);
  if (fm.seoTitle) {
    totalSeoTitles++;
    if (fm.seoTitle.includes('Om Spanska')) {
      fail(`Filen ${path.relative(ROOT, file)} har otillåtet 'Om Spanska' i seoTitle: '${fm.seoTitle}'`);
    }
  }
}
ok(`Global skanning klar: ${totalSeoTitles} sidor med seoTitle validerade mot dubbel branding.`);

// ── 6. Verifiera interna länkar i samtliga MDX-filer ───────────────────

console.log('\n6. Granskar interna länkar i samtliga MDX-filer...');

let totalLinksChecked = 0;
for (const file of allMdx) {
  const raw = fs.readFileSync(file, 'utf8');

  // Markdown-länkar [text](url)
  const mdLinks = [...raw.matchAll(/\[([^\]]+)\]\(([^)]+)\)/g)];
  for (const m of mdLinks) {
    const href = m[2].trim();
    if (href.startsWith('http') || href.startsWith('#') || href.startsWith('mailto:')) continue;
    const cleanHref = href.split('#')[0].split('?')[0].replace(/\/$/, '');
    if (cleanHref) {
      totalLinksChecked++;
      if (!validRoutes.has(cleanHref)) {
        fail(`Bruten intern länk i ${path.relative(ROOT, file)}: '${href}' (${cleanHref} finns inte)`);
      }
    }
  }

  // JSX-länkar href="/..." eller href: "/..."
  const jsxLinks = [...raw.matchAll(/href[:=]\s*["']([^"']+)["']/g)];
  for (const m of jsxLinks) {
    const href = m[1].trim();
    if (href.startsWith('http') || href.startsWith('#') || href.startsWith('mailto:')) continue;
    const cleanHref = href.split('#')[0].split('?')[0].replace(/\/$/, '');
    if (cleanHref) {
      totalLinksChecked++;
      if (!validRoutes.has(cleanHref)) {
        fail(`Bruten JSX-länk i ${path.relative(ROOT, file)}: '${href}' (${cleanHref} finns inte)`);
      }
    }
  }
}
ok(`Alla ${totalLinksChecked} interna länkar i MDX är giltiga och pekar på existerande sidor.`);

// ── Slutrapport ───────────────────────────────────────────────────────

console.log('\n────────────────────────────────────────────────────────');
if (errors === 0) {
  console.log(`\x1b[32m✔ Alla SEO- och omdirigeringskontroller slutfördes framgångsrikt (0 fel, ${warnings} varningar).\x1b[0m\n`);
  process.exit(0);
} else {
  console.error(`\x1b[31m✖ SEO-verifieringen misslyckades med ${errors} fel och ${warnings} varningar.\x1b[0m\n`);
  process.exit(1);
}
