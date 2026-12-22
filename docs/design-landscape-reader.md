# Landskapet och läsrummet

Denna riktning ersätter den tidigare designen med vinröda ljusflöden.

## Bild 1 – landskap, kontrast och luft

Referensen bygger på tre horisontella band: en tunn vit navigation, ett brett landskap och en vit introduktion. Landskapet upptar drygt halva den visade höjden och får vara fritt från rubriktext. Byn ligger nära horisonten, med fält i förgrunden och flera bergslager bakom. Det ger djup utan ett påträngande motiv. Den lilla kyrkan och de vertikala träden balanserar de långa horisontella linjerna.

Bildens yta är avgörande: mycket små vävliknande punkter och streck gör att den känns illustrerad och digital samtidigt. Fälten är milda gröna, bergen lavendelblå och himlen persiko- och smörgul. Det är en mjuk datorgrafisk känsla, snarare än en blank teknisk illustration.

Under bilden står en stor, tunn serifrubrik till vänster. Den mindre förklaringen och de rundade knapparna ligger till höger. Hierarkin skapas av skala, placering och luft. Den nedre logotypremsan är avgränsad med tunna linjer; Om Spanska använder sina befintliga språkexempel i motsvarande lätta rytm, utan påhittade partnerlogotyper.

### Tillämpning

- Ett nytt illustrerat andalusiskt landskap: olivlundar, vit by, terrakottatak och berg i kvällsljus.
- Långsam panorering och zoom, diskret växlande ljus samt två fåglar som passerar. Det är en illustrerad scen med webbanimation, inte ett videoklipp.
- En pausknapp. Minskad rörelse i systeminställningen stänger av animationen.
- En ljus startsida med stor serifrubrik, mindre förklaring och diskreta rundade knappar.
- En tunn genomskinlig navigation med suddad bakgrund och transparenta sidknappar. Grammatik, Lärstigen, Öva, Blogg, sökning, grammatikläge och framsteg finns kvar. Ikonstjärnan vid webbplatsnamnet är borttagen.

## Bild 2 – kompakt kunskapsarbete

Referensen visar en arbetsmiljö, inte en vanlig artikel med breda marginaler. Den mörka vänsterspalten fungerar som ett innehållsträd. Texten är liten och tät, med tunna avdelare. Två dokument ligger intill varandra och kan läsas oberoende. Det ena kan vara en förklaring och det andra ett exempel, en källa eller en annan närliggande fråga.

Rubriker, blockcitat och vissa ord får ockragul färg. Överstrykningar markerar delar av meningar i stället för att göra hela sektioner till stora färgplattor. Tabellerna ligger direkt i textflödet, med kompakta celler. De extra panelerna för kalender och uppgifter är appens verktyg; de behövs inte för Om Spanskas grammatik och har därför inte kopierats.

### Tillämpning

- Ljust läsrum som standard, med två jämnbreda dokumentytor och en smal, hopfällbar sidebar. Mörkt tema kan väljas i navbaren och gäller hela webbplatsen.
- En genomgång till vänster och ett valbart jämförelsedokument till höger. Preteritum öppnas till exempel med Imperfekt som jämförelse.
- Separat rullning. Val och rullning till höger ändrar inte vänster sidans plats.
- En sida är förvalt. Två sidor kan väljas med läsväxlaren. På mobil används då två flikar för att hålla texten läsbar.
- Cirka 13 px brödtext på dator, 14 px på mobil, kompakta rubriker och diskret metadata.
- Dämpade markeringar i guld, salvia och rosaton. Fetmarkerade nyckelord får en låg, halvtransparent överstrykning.
- Innehållsförteckningen för varje dokument kan fällas ut, så den inte kräver en tredje stor kolumn.
- Sökningen har samma läsbara ljusa eller mörka färgtema som sidan. Temavalet sparas i webbläsaren och synkas mellan flikar och båda dokumentytorna.

IBM Plex Sans ersätter Arial i gränssnitt, sansrubriker och genomgångstext. Normal och äkta kursiv stil ligger lokalt i `public/fonts/ibm-plex-sans/`, tillsammans med IBM:s fontlicens. Serifrubriker och monospaceetiketter behåller sina separata roller. Inga externa fontanrop behövs när webbplatsen används.

## Innehåll och funktion

Originalens innehåll, lägen och interaktiva exempel återanvänds i båda läsytorna. Den högra läsytan är en separat dokumentvy, så rubrikankare, övningar och rullning inte kolliderar med vänster sida. Den använder samma lokala grammatikläge och delar sparade framsteg. Att bara öppna ett jämförelsedokument markerar det inte som läst eller flyttar den ordinarie fortsättningspunkten.

Jämförelselänkarna `/las/docs/...` och `/las/mer/...` är interna läsvyer med `noindex` och kanonisk hänvisning till originalgenomgången. De ordinarie dokumentadresserna och deras metadata är kvar. Inga nya innehållsfiler eller kopierade versioner av genomgångarna har skapats.

Alla 334 filer i `content`, `content_lattsam`, `data` och `lib` har kontrollerats mot fingeravtrycken före omformgivningen och är identiska.

## Bildresurs

Ny projektresurs: `public/img/rebrand/andalusia-tapestry.png`. Genererad med OpenAI ImageGen utifrån den nya riktningen; referensbilden har inte kopierats in som webbplatsbild.

Slutlig bildprompt:

> Use case: stylized-concept. Create an exceptionally beautiful ultra-wide panoramic illustrated landscape for a Swedish website teaching Spanish. No text, no typography, no UI, no borders. Entire composition is an atmospheric peaceful rural Andalusian landscape at warm early evening, viewed across gently rolling olive groves and golden-green cultivated fields. On the central horizon a small distinctly Spanish whitewashed village with weathered ochre stone bell tower, terracotta tiled roofs and a tiny arched chapel, a few dark cypress trees and rounded silver-green olive trees, no people. Long lavender and dusty periwinkle Sierra mountains behind. Pale apricot, butter yellow and soft peach sky with delicate elongated pink-lilac clouds, a large diffused cream setting sun near upper-left. Foreground sage green and muted olive textured fields with curving furrows. Art direction: sophisticated retro digital tapestry, intricate stippled crosshatching and tiny woven pixel/dither texture across the entire image, like an embroidered pastoral landscape crossed with vintage computer-generated illustration. Restrained pastel pigments, tactile grain, absolutely not photorealistic, not 3D, not glossy, not neon. Horizontal layered depth, low village silhouette around center, sky occupying upper half, harmonious muted colors and quiet light. A seamless feeling of open countryside, fine pixel-like marks at every scale. Wide landscape aspect ratio approximately 3:1, intended as a full width website banner.

## Funktionskontroller

- Byte av jämförelsedokument, till exempel Imperfekt till Perfekt.
- En sida respektive två sidor.
- Separat rullning: vänster rullades 791 px medan höger stannade på 0 px.
- Synkat Lättsam/Rigorös mellan båda dokumentytorna.
- Sidbyte genom den kompakta sidebaren.
- Mobilflikar, pausknapp och mobilbredder.
- Originalfilerna med innehåll, data och logik är oförändrade.
- Produktionsbygge och typkontroll är godkända. Bygget omfattar 436 sidor inklusive de interna läsvyerna.
- SEO- och länkkontroll: 562 giltiga interna innehållslänkar, 0 fel och 0 varningar.

## Lokal förhandsvisning

En befintlig utvecklingsserver kör redan projektet på port 3001. Förhandsvisningen på port 3002 använder därför egna byggfiler, så att de två servrarna inte skriver över varandras filer. Standardbyggets inställningar är kvar när miljövariabeln saknas.

```sh
OMSPANSKA_DIST_DIR=.next-reader npm run build
OMSPANSKA_DIST_DIR=.next-reader npm run start -- --hostname 127.0.0.1 --port 3002
```

Den isolerade produktionsversionen har verifierats i webbläsaren, inklusive den ordinarie genomgången och jämförelsedokumentet. Inga webbläsarfel registrerades i den nya kontrollfliken.
