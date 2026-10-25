# SEO-baslinje och teknisk kartläggning för Om Spanska

Upprättad: 25 oktober 2026  
Domän: `https://www.omspanska.se`  
Search Console-egendom: `sc-domain:omspanska.se`  
Underlagsperiod: 24 juli – 23 oktober 2026 (3 månader)  

---

## 1. Verifierad Search Console-baslinje

### Övergripande mätvärden (Webbsök, inga enhets-/landsfilter)

| Mätvärde | Värde | Kommentar |
|---|---:|---|
| Totala klick | 470 | Organiska klick under 3-månadersperioden |
| Totala exponeringar | 71 900 | Sökvisningar i Google |
| Genomsnittlig CTR | 0,7 % | Låg klickfrekvens relativt genomsnittlig position |
| Genomsnittlig position | 7,4 | Stabil placering på sida 1 för många relevanta fraser |

### Toppfrågor från Search Console

| Sökfråga | Klick | Exponeringar | CTR | Position | Intention & kommentar |
|---|---:|---:|---:|---:|---|
| perfekt spanska | 6 | 800 | 0,8 % | 3,8 | Mycket stark position; potential att fördubbla klick med bättre söktitel och utdrag. |
| spanska alfabetet | 7 | 813 | 0,9 % | 7,6 | Stabil position; alfabetssidan behöver skarpare snippet. |
| imperfekt spanska | 0 | 707 | 0,0 % | 7,0 | Hög volym men 0 klick; saknar tydligt svar i sökresultatet. |
| preteritum spanska | 2 | 547 | 0,4 % | 9,9 | Låg CTR; elev söker böjning och exempel. |
| presens spanska | 1 | 340 | 0,3 % | 6,4 | Kärnämne i skolan; stor förbättringspotential. |
| por | 0 | 2 121 | 0,0 % | 11,0 | Bred enordsfråga med blandad intention; ska inte prioriteras före 'por och para'. |
| que | 1 | 1 961 | 0,1 % | 6,7 | Bred enordsfråga; delvis icke-svensk sökintention. |

### Topplandningssidor från Search Console

| Sökväg (`https://www.omspanska.se`) | Klick | Exponeringar | CTR | Position | Primärt innehåll |
|---|---:|---:|---:|---:|---|
| `/docs/verb/tempus/perfekt` | 77 | 7 151 | 1,1 % | 5,8 | Perfekt (haber + particip) |
| `/docs/pronomen/personliga` | 18 | 4 603 | 0,4 % | 7,7 | Personliga pronomen (subjekt, ackusativ, dativ) |
| `/docs/grunder/alfabet` | 18 | 3 838 | 0,5 % | 7,3 | Alfabetet och uttal |
| `/docs/verb/tempus/preteritum` | 15 | 4 054 | 0,4 % | 8,5 | Preteritum (avslutad dåtid) |
| `/mer/ser-och-estar` | 14 | 3 616 | 0,4 % | 6,9 | Ser eller estar |
| *Icke-www / trailing slash*: `https://omspanska.se/docs/verb/tempus/perfekt/` | 19 | 1 297 | 1,5 % | 4,2 | Visar att äldre varianter fortfarande genererat trafik |

---

## 2. Indexeringsstatus (per 16 oktober 2026)

| Statuskategori | Antal URL:er | Bedömning och åtgärd |
|---|---:|---|
| **Indexerade sidor** | 51 | Kärninnehållet (docs, mer, blogg, övningar). Målet är att dessa hålls rena och indexerbara. |
| **Sida med omdirigering** | 130 | Äldre Docusaurus-URL:er och normaliseringsadresser. Helt normalt och avsiktligt så länge slutadressen är 200. |
| **Hittades inte (404)** | 46 | Faktiska 404:or från äldre sajtlänkar och Google-minne som saknat omdirigeringsregel i `netlify.toml`. |
| **Alternativ sida med korrekt kanonisk tagg** | 5 | Normal konsolidering (t.ex. http/https eller snedstreck). |
| **Genomsökt, inte indexerad för närvarande** | 2 | Behöver granskas i URL-inspektion; ska hållas minimal. |
| **Upptäckt, inte indexerad för närvarande** | 15 | Ofta adresser Google hittat men ännu inte prioriterat att hämta. |

---

## 3. Begränsningar i nulägesunderlaget

1. **Ingen direkt Google Search Console API-nyckel**: Underlaget baseras på den manuella exporten och granskningen gjord 25 oktober 2026 i Search Console för `sc-domain:omspanska.se`.
2. **Core Web Vitals**: Saknar tillräcklig fältdata i Search Console på grund av låg domäntrafikvolym. Labbmätningar (Lighthouse) ska användas som proxy.
3. **Fråge-per-sida-koppling**: Frågelistan och sidlistan från Search Console är aggregerade separat av Google; frågesummor motsvarar inte exakt sidtotalsiffrorna på grund av anonymiseringströsklar hos Google.
