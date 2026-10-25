# Genomförandeplan för Om Spanskas synlighet på Google

Underlag granskat 25 oktober 2026. Dokumentet är ett uppdrag att lämna till en annan AI med tillgång till kodbasen och helst Google Search Console. Det beskriver planerat arbete; SEO-ändringarna är inte genomförda.

## Uppdrag till genomförande AI

Optimera omspanska.se för relevanta organiska sökningar från svenskspråkiga personer som lär sig spanska. Prioritera återställning av gamla relevanta adresser, tydliga sökresultat och pedagogiskt innehåll på befintliga sidor. Bevara webbplatsens design, övningar, lägena Lättsam/Rigorös och fungerande adresser.

Arbeta i stegen nedan. Läs aktuella projektinstruktioner och kontrollera nuläget innan ändringar: kod och Search Console kan ha ändrats sedan granskningen. Skilj verifierade fel från hypoteser. Genomför och verifiera lokala ändringar, och lämna en konkret ändringsrapport. Publicering och externa kontakter ingår först när beställaren uttryckligen ber om det.

## 1. Verifierat nuläge

### Search Console

Rapport: domänegendomen `sc-domain:omspanska.se`, söktyp Webb, valt intervall 3 månader, diagramperiod **24 juli–23 oktober 2026**. Inget ytterligare land- eller enhetsfilter var valt.

| Mätvärde | Värde |
|---|---:|
| Klick | 470 |
| Exponeringar | cirka 71 900, visat som 71,9 tn |
| Genomsnittlig CTR | 0,7 % |
| Genomsnittlig position | 7,4 |

Exempel från frågerapporten, samma period:

| Sökfråga | Klick | Exponeringar | CTR | Position |
|---|---:|---:|---:|---:|
| perfekt spanska | 6 | 800 | 0,8 % | 3,8 |
| spanska alfabetet | 7 | 813 | 0,9 % | 7,6 |
| imperfekt spanska | 0 | 707 | 0 % | 7,0 |
| preteritum spanska | 2 | 547 | 0,4 % | 9,9 |
| presens spanska | 1 | 340 | 0,3 % | 6,4 |
| por | 0 | 2 121 | 0 % | 11,0 |
| que | 1 | 1 961 | 0,1 % | 6,7 |

Exempel från sidrapporten, samma period. Följande sökvägar avser `https://www.omspanska.se`:

| Sida | Klick | Exponeringar | CTR | Position |
|---|---:|---:|---:|---:|
| /docs/verb/tempus/perfekt | 77 | 7 151 | 1,1 % | 5,8 |
| /docs/pronomen/personliga | 18 | 4 603 | 0,4 % | 7,7 |
| /docs/grunder/alfabet | 18 | 3 838 | 0,5 % | 7,3 |
| /docs/verb/tempus/preteritum | 15 | 4 054 | 0,4 % | 8,5 |
| /mer/ser-och-estar | 14 | 3 616 | 0,4 % | 6,9 |

Även `https://omspanska.se/docs/verb/tempus/perfekt/` hade 19 klick och 1 297 exponeringar. Historiska resultat på olika adresser bevisar inte att dubbletter finns live idag; verifiera omdirigeringarna innan slutsatser dras.

Indexeringsrapporten var senast uppdaterad **16 oktober 2026**:

| Status | Antal |
|---|---:|
| Indexerade | 51 |
| Sida med omdirigering | 130 |
| Hittades inte, 404 | 46 |
| Alternativ sida med korrekt kanonisk tagg | 5 |
| Genomsökt, inte indexerad för närvarande | 2 |
| Upptäckt, inte indexerad för närvarande | 15 |

De 198 oindexerade adresserna är alltså inte 198 fel som ska åtgärdas. Omdirigeringar och alternativa adresser kan vara avsiktliga. Det saknades data för Core Web Vitals på både mobil och desktop; det innebär inte ett godkänt prestandatest.

### Kodbasen

- Next.js App Router med MDX-innehåll i `content/docs`, `content/mer` och `content/blog`.
- `lib/site.ts` använder redan `https://www.omspanska.se` som primär adress.
- Sidtitlar, beskrivningar och canonical finns redan för grammatik- och bloggsidor i respektive `generateMetadata`. Bygg vidare på detta.
- Exempel: perfekt-sidans innehållstitel är bara `Perfekt`; layoutens titelmall lägger till `· Om Spanska`. En mer beskrivande söktitel kan testas utan att ändra URL.
- `netlify.toml` innehåller många 301-regler från äldre Docusaurus-adresser, med specialtecken och äldre versalisering.
- `app/sitemap.ts` skapar en sitemap, men saknar `lastModified` och innehåller bland annat `/framsteg` och `/repetition`.
- `app/robots.ts` hänvisar redan till sitemapen. `/tack` är både blockerad där och märkt `noindex` på sidan; granska kombinationen eftersom Google måste kunna läsa en sida för att upptäcka dess noindex.
- Grammatikmallarna kan rendera två innehållsversioner och två H1-element, där CSS styr synlighet. Undersök renderat resultat och tillgänglighet innan eventuell ändring; detta är inte i sig bevis för ett rankingproblem.
- Ingen JSON-LD hittades i den granskade sökningen genom `app` och `lib`. Kontrollera hela projektet innan ny implementation.

## 2. Etapp P0: baslinje och teknisk kartläggning

### 2.1 Spara ett jämförbart underlag

Exportera Search Console-data för senaste kompletta 28 dagar och föregående 28 dagar samt 3 månader. Använd samma söktyp och dokumentera datum och filter. Segmentera Sverige/alla länder, mobil/desktop och varumärke/övriga frågor. Behåll den globala baslinjen ovan separat.

Skapa en tabell med sökfråga, landningssida, klick, exponeringar, CTR, position och period. Hämta fråga per sida via sidfilter eller API; försök inte koppla samman två fristående topplistor som om de visade samma rader. Search Console visar inte alla frågor och frågesummor behöver inte motsvara totalen.

Exportera alla tillgängliga exempel för de fem indexeringsorsakerna. Granska URL-inspektion för de viktigaste målsidorna: indexeringsstatus, senaste genomsökning, deklarerad canonical och Googles valda canonical.

**Leverans:** `seo-baseline.md`, `seo-url-audit.csv` och `seo-query-page-map.csv`, med insamlingsdatum och begränsningar. Om Search Console saknas: dokumentera vad som saknas och fortsätt med kod- och HTTP-granskningen utan att hitta på mätvärden.

### 2.2 Kontrollera gamla adresser och konsolidering

Utgå särskilt från dessa faktiska 404-exempel i rapporten:

```text
https://www.omspanska.se/docs/Verb/Verb som gustar
https://www.omspanska.se/docs/Verb/Tempus/Pluskvamperfekt
https://omspanska.se/docs/verb/verb som gustar/
https://omspanska.se/docs/grunder & uttal/ordförändringar/
https://omspanska.se/docs/adjektiv/ísimo/
https://www.omspanska.se/docs/prepositioner/tidsuttryck/
https://www.omspanska.se/docs/Prepositioner/Tidsuttryck
https://omspanska.se/docs/Adverb/Aquí, allí, ahí
https://www.omspanska.se/docs/Adverb/Muy & mucho
https://www.omspanska.se/docs/grunder & uttal/uttal/
```

Verifiera dagens HTTP-svar; listan är historisk. Hitta närmaste innehållsmässiga motsvarighet via innehållslagret och aktuella slugs. Använd 301 för gamla adresser med relevant ersättare. Behåll korrekt 404 eller 410 när ingen ersättare finns. Skicka inte alla okända URL:er till startsidan.

Testa http/https, www/utan www, avslutande snedstreck, versaler/gemener och URL-kodning av å/ä/ö, mellanslag och &. Testa även Unicode NFC/NFD där relevant. Ändra bara faktiska äldre eller motsvarande varianter, inte godtyckliga adresser.

Granska `netlify.toml` och Netlifys domäninställningar tillsammans. Lägg inte till breda normaliseringsregler som kolliderar med befintliga regler. Uppdatera interna länkar direkt till slutadresserna. Försök nå slutadressen med en permanent omdirigering; dokumentera om hostens HTTPS-normalisering kräver ytterligare ett steg.

**Godkänt när:** alla kartlagda äldre URL:er med ersättare når rätt, indexerbar 200-sida utan loop, slutadressen har rätt canonical och saknas som 404 i den egna kontrollen. Search Consoles historiska rapport behöver inte bli tom direkt.

### 2.3 Sitemap och indexeringsavsikt

Crawla alla aktuella sitemap-adresser och inventera statuskod, canonical, indexeringsdirektiv, titel, beskrivning, H1 och interna inlänkar. Sitemapen ska bara innehålla de kanoniska, indexerbara 200-adresser som ska synas i sökningar.

Bedöm `/framsteg` och `/repetition` utifrån det innehåll en ny besökare faktiskt ser utan lokal progress. Om de saknar självständigt sökvärde: sätt `noindex` och ta bort dem ur sitemapen, men behåll funktion och navigering. Bevara indexering för användbara övningsverktyg och ge dem en tydlig publik introduktion.

Kontrollera att noindex kan läsas av Google; robots.txt är inte ett sätt att garantera avindexering. Utred båda registrerade sitemap-varianterna i Search Console och använd en konsekvent primär sitemap. Lägg bara till `lastModified` när verkliga, betydelsefulla innehållsändringar kan dateras tillförlitligt; använd inte byggdatum för alla sidor. Lägg inte tid på att justera sitemapens `priority` och `changeFrequency`, som Google ignorerar.

## 3. Etapp P1: förbättra befintliga landningssidor

### 3.1 Välj första omgången

Börja med **perfekt, personliga pronomen, alfabetet, preteritum och ser/estar**, utifrån verifierade siddata ovan. Bedöm också imperfekt och presens med fråga-per-sida-data. Kontrollera `/mer/por-och-para`: översikten visade en exponeringsökning på 160 % för 12–18 oktober jämfört med 5–11 oktober, men signalen behöver granskas mot faktiska frågor och klick.

Prioritera relevanta frågor med många exponeringar och möjlighet att förbättra position eller klick. Breda enordsfrågor som `por` och `que` kan ha annan intention eller annat språk; använd dem inte som huvudmål enbart för att de har många exponeringar.

Inspektera aktuella svenska sökresultat för 5–10 prioriterade frågor. Dokumentera datum, språk, enhet och vilka resultattyper som syns. Leta efter vilket svar eleven vill ha och vilket pedagogiskt värde som saknas. Kopiera inte konkurrenters text. Dra inte slutsatsen att låg CTR enbart beror på metabeskrivningen: position, resultatfunktioner och frågemix påverkar också.

### 3.2 Titlar och beskrivningar

Separera vid behov `seoTitle` från den pedagogiska innehållstiteln i MDX/frontmatter. Uppdatera typer och innehållsläsare, med fallback till befintlig titel. Använd samma metadatahantering för docs och mer. Förhindra dubbla varumärkessuffix.

Exempel att anpassa efter innehållet:

| Sida | Föreslagen titel före layoutens varumärkessuffix |
|---|---|
| Perfekt | Perfekt på spanska – haber, particip och exempel |
| Personliga pronomen | Personliga pronomen på spanska – tabell och exempel |
| Alfabetet | Spanska alfabetet – bokstäver och uttal |
| Preteritum | Preteritum på spanska – böjning och exempel |
| Ser/estar | Ser eller estar? Skillnader med spanska exempel |

Skriv en unik och korrekt metabeskrivning som berättar vad eleven får hjälp med. Exempel för perfekt: ”Lär dig bilda perfekt på spanska med haber och particip. Se böjningstabell, oregelbundna particip och exempel med svensk översättning.” Använd det bara om sidan faktiskt erbjuder detta. Undvik fasta teckenkrav som mål i sig och löften om innehåll som saknas.

Google kan skriva om både titel och utdrag. Kontrollera därför titel, framträdande rubrik och inledning tillsammans. Behåll fungerande URL:er.

### 3.3 Förbättra innehållet där det behövs

Gör en innehållsluckeanalys innan text läggs till. För varje prioriterad sida:

1. Ge ett direkt svar på sidans huvudfråga tidigt.
2. Visa relevant böjnings- eller jämförelsetabell som riktig HTML-text.
3. Ge egna spanska exempel med svensk översättning och förklaring.
4. Förklara vanliga svenska elevmisstag och relevanta undantag.
5. Länka till relevant övning och närliggande förklaring.
6. Lägg bara till frågor och svar som hjälper läsaren; upprepa inte samma innehåll.

Perfekt bör tydligt behandla haber + particip, oregelbundna particip och relevanta regionala skillnader i användning. Preteritum och imperfekt behöver tydliga kontraster och sammanhang, inte missvisande absoluta tumregler. Ser/estar ska inte reduceras till permanent/tillfälligt. Granska språkfakta och referenser; hitta inte på författarmeriter eller granskningsdatum.

Bevara Lättsam/Rigorös. Kontrollera att båda lägena ger begriplig rubrikstruktur, fungerande ankarlänkar och åtkomligt innehåll. Ändra inte hela arkitekturen enbart för att två versioner finns i HTML.

**Godkänt när:** de första fem sidorna har granskade titel- och textförslag, korrekta metadata i renderad HTML, fungerande exempel/övningar och dokumenterade före/efter-ändringar.

## 4. Etapp P1–P2: interna länkar och förtroende

- Säkerställ att alla prioriterade innehållssidor nås via crawlbara länkar från grammatikhubben eller närliggande sidor. Inventera föräldralösa sidor.
- Lägg kontextuella länkar där de hjälper: perfekt till particip och preteritum, preteritum till jämförelsen med imperfekt, pronomen till relevanta objektpronomen. Verifiera faktiska adresser först.
- Förbättra övningssidornas publika introduktion vid behov. Exempelvis kan Verbdrillen ha en beskrivande söktitel och serverrenderad förklaring av vad och hur man övar. Kontrollera initial HTML och renderad vy innan implementation.
- Beskriv vem som ansvarar för innehållet, hur rättelser hanteras och vilka källor som används. Utgå från kontaktinformationen som redan finns; be beställaren om saknade biografiska uppgifter.
- Överväg `BreadcrumbList` för verkliga brödsmulor och `WebSite` för webbplatsnamn. Låt data motsvara synligt innehåll, använd riktiga URL:er och validera. Prioritera detta efter trasiga adresser och viktiga landningssidor. Strukturerad data ger ingen rankinggaranti.
- Föreslå en kort lista relevanta skol- och lärarresurser där sajten kan vara användbar. Skicka inga förfrågningar och köp inga länkar inom detta uppdrag.

## 5. Etapp P2: mobilprestanda och kontroll

Kör Lighthouse/PageSpeed på startsidan, en grammatikartikel och ett övningsverktyg på mobil. Spara datum och mätförutsättningar. Skilj labbdata från verkliga användardata; Search Console saknade fältdata i granskningen.

Undersök stora JavaScript-paket, initial renderering av övningar, typsnitt och layoutförskjutningar från annonser. `app/layout.tsx` laddar AdSense: mät påverkan innan åtgärd, och ändra inte annonsstrategin utan ett uttryckligt beslut. Reservera utrymme för element som annars förskjuter innehållet.

Använd CWV-gränserna LCP ≤ 2,5 s, INP ≤ 200 ms och CLS ≤ 0,1 som mål för god fältprestanda vid 75:e percentilen. Ett enskilt Lighthouse-resultat verifierar inte detta.

## 6. Verifiering och leverans

Kör `npm run typecheck`, `npm run build` och en riktad SEO-kontroll av byggd eller driftsatt sajt. Kontrollera:

- Statuskod och hela omdirigeringskedjan för gamla URL:er i kartläggningen.
- Unik, relevant titel, beskrivning och korrekt canonical på prioriterade sidor.
- Inga oavsiktliga noindex, robots-blockeringar eller canonical till startsidan.
- Sitemap som bara innehåller avsedda indexerbara slutadresser.
- Serverrenderat huvudinnehåll och crawlbara interna länkar.
- Fungerande mobilvy, Lättsam/Rigorös, ankarlänkar och övningar.
- Eventuell strukturerad data med relevant valideringsverktyg.

Automatisera återanvändbara kontroller för redirects, sitemap och metadata där de förhindrar regressioner. Dokumentera fel som redan fanns och miljöhinder. Redovisa ändrade filer, före/efter-exempel, testresultat och kvarstående manuella steg.

Efter godkänd publicering: verifiera samma saker live, inspektera ett urval viktiga URL:er i Search Console och skicka in korrekt sitemap om det behövs. Begär indexering för ett litet antal viktiga ändrade sidor, inte varje dag för alla sidor. Starta verifiering av åtgärdade problem först efter att livekontrollen visar rätt beteende.

## 7. Uppföljning efter publicering

Registrera publiceringsdatum och ändringar per URL. Följ upp efter cirka 2, 4 och 8 veckor, med jämförbara kompletta 28-dagarsperioder och samma filter. Använd föregående år om data finns och beakta skolterminer, lov och webbplatsflytt.

Primärt utfall: fler relevanta organiska klick till prioriterade sidor. Följ även exponeringar, fråga/sida-position och CTR vid liknande position, land och enhet. Håll breda enordsfrågor och varumärkessökningar separat. Utvärdera inte bara total CTR, som kan sjunka när nya frågor börjar ge exponeringar.

Tekniskt mål: inga kvarvarande fel i den verifierade URL-kartläggningen för sidor som har en relevant ersättare. Målet är inte noll uteslutna adresser i Search Console. För indexering ska andelen önskade kanoniska innehållssidor följas, inte alla historiska URL:er.

Sätt numeriska trafikmål efter den uppdaterade baslinjen. Som räkneexempel skulle 1,0 % CTR på exakt 71 900 exponeringar motsvara cirka 719 klick, men det är varken en prognos eller ett resultatlöfte. Dra inte säkra slutsatser från ett fåtal klick eller samtidiga förändringar.

## Föreslagen arbetsordning

| Omgång | Arbete | Beroende |
|---|---|---|
| 1 | Baslinje, URL-kartläggning, redirects och canonical | Tillgång till kod; Search Console för fullständigt underlag |
| 2 | Sitemap, indexeringsavsikt och första fem landningssidorna | Kartläggning klar |
| 3 | Internlänkar, övningsintroduktioner, förtroende och eventuell schema | Innehåll och adresser fastställda |
| 4 | Mätbaserade prestandaåtgärder och slutkontroll | Mätningar och byggbar version |
| Efter publicering | Livekontroll och uppföljning vecka 2, 4 och 8 | Publicerad version |

Undvik massproduktion av snarlika artiklar, ändrade slugs utan behov, keyword stuffing, köpta länkar, påhittade datum och SEO-arbete som bara ändrar meta keywords. Planera inte FAQ-rich results: Google har avvecklat funktionen. Lägg nya artiklar först när frågedata och befintligt innehåll visar en verklig lucka.

## Källor och åtkomst

- [Search Console: resultat](https://search.google.com/search-console/performance/search-analytics?resource_id=sc-domain%3Aomspanska.se). Privata rapportvärden ovan lästes i den inloggade webbläsaren; länken kräver behörighet.
- [Search Console: indexering](https://search.google.com/search-console/index?resource_id=sc-domain%3Aomspanska.se).
- [Om Spanska](https://www.omspanska.se/). Kodbasen granskades lokalt; produktionsversionen måste kontrolleras separat. Två artikelhämtningar via sökverktyget misslyckades och används inte som bevis för driftfel.
- [Google: canonical och konsolidering](https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls).
- [Google: titlar i sökresultat](https://developers.google.com/search/docs/appearance/title-link).
- [Google: utdrag och metabeskrivningar](https://developers.google.com/search/docs/appearance/snippet).
- [Google: skapa och skicka sitemap](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap).
- [Google: Search Essentials](https://developers.google.com/search/docs/essentials).
- [Google: dokumentationsuppdateringar, inklusive avveckling av FAQ-resultat](https://developers.google.com/search/updates).
- [Google: Core Web Vitals](https://developers.google.com/search/docs/appearance/core-web-vitals).

Kontrollera Googles aktuella dokumentation vid genomförandet. Den anger rekommendationer och behörighetskrav, inte löften om indexering, visning eller ranking.
