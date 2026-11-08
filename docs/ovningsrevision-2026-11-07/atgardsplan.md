# Övningsrevision och åtgärdsplan

Datum: 7 november 2026. Avser den lokala arbetskopian vid granskningen. Befintliga och pågående ändringar har bevarats. Inga rättningar av produktionslogiken ingår i denna leverans.

## Slutsats

Användarens svar **fui, fuiste, fue, fuimos, fuisteis, fueron är korrekta**. Tabellstudiens facit är fel. Det är ett reproducerat datauppslags- och genereringsfel, inte ett stavfel hos användaren.

Flera oberoende fel finns i övningarna. Att endast lägga in `fui` som ett accepterat alternativ skulle lämna både det felaktiga facit och övriga fel kvar. Åtgärden behöver omfatta facitkällan, osäkra reservregler, svarsalternativ, innehållets komponentgränssnitt och regressionstester.

## Granskningens omfattning och gränser

| Område | Utförd kontroll | Resultat |
| --- | --- | --- |
| Verbdrillens grunddata | Befintlig `npm run audit:verbs` | Godkänner 265 poster och 651 böjningsserier. Kontrollen omfattar inte den nya tabellbyggaren. |
| Tabellstudie, skriva och pusselbitar | Genererat alla 189 tabeller för katalogens 63 verb i tre modus, totalt 3 339 celler. Åtta oberoende förväntade språkfall har testats mot den faktiska rättningsfunktionen. | Alla åtta kontrollfall misslyckas. 346 av 567 tempuskolumner saknar exakt träff i grunddata och använder reservgenerering. Detta är **inte** ett påstående att alla 346 är fel. |
| Tabellpusslet | 17 tabeller, 296 celler: dimensioner, egna facitsvar och inaktiva kolumner | Inga strukturella fel eller avvisningar av egna aktiva facitsvar hittades. En felaktig pedagogisk etikett hittades. |
| Glosdrillen | Alla 15 kortlekar, 750 ord: antal, dubbletter inom kortlek och rättning av egna uppslagsord. Granskning av skriv- och flervalslogik. | Alla uppslagsord accepteras i sin lagrade form. Unicodefel vid likvärdiga accenttecken reproducerat. |
| Konstruktionsdrillen | Alla 22 uppgifter och 44 målsvar: svarsalternativ, regelnamn, luckmarkörer och ordningsfunktion | Rätt alternativ finns i de kontrollerade valen. 12 uppgifter använder fel luckformat. Blandningsfunktionen lämnar ordningen oförändrad inom varje kategori. |
| Meningsbygget | Alla 30 uppgifter och deras godtagna ordningar kontrollerade mot de flyttbara bitarna | 13 alternativa ordningar är omöjliga med exakt tillgängliga bitar; en förblir omöjlig även om versaler och skiljetecken ignoreras. Grundalternativet finns kvar; alla 30 uppgifter är alltså inte blockerade. |
| Lärstigens centrala miniövningar | Samtliga 66 frågor: svarindex och dubbletter i alternativ | Inga strukturella svarindexfel hittades. Detta intygar inte att varje språklig förklaring är fullständigt korrekt. |
| Inbäddade övningar och exempel | Samtliga 258 MDX-filer genomsökta med MDX-parser och GFM, samma syntaxstöd som renderingen. I läsbara filer hittades 110 MiniQuiz, 12 SentenceTransform, 12 MeaningSwitch och 8 SentenceSteps. | 23 filer ger syntaxfel. Alla 110 observerade MiniQuiz-anrop saknar den questions-array som komponenten kräver. Dessa antal är separata; fler komponentfel kan finnas i filer som inte kunde parsas. |
| Dagens repetition | Kodgranskning av facitkällor, normalisering och koppling till framsteg | Använder grunddata för verb, inte tabellgeneratorn. Samma Unicodeproblem som snabbdrill/glosdrill. |

Granskningen täcker samtliga befintliga övningssystem och gör heltäckande strukturella kontroller av ovanstående datamängder. Den är **inte en fullständig språklig certifiering av samtliga 3 339 genererade former, 750 översättningar och varje fri textsats**. Språklig källkontroll och slutlig webbläsartestning för hela övningsmatrisen återstår som uttryckliga godkännandekrav i planen. Inga nya webbläsartester eller fullständigt produktionsbygge har körts under denna revision; användarens skärmbild och körning av den faktiska datalogiken belägger ursprungsfelet. MDX-felen är parser- och gränssnittsfynd, inte uppmätta HTTP-fel.

## Bekräftade problem och lösningar

### P1 — Felaktigt facit i Verbdrillens tabellstudie

**Kod:** `data/verb-tables.ts`, främst `findInVerbData` och `conjugateSpanishFallback`; `data/verbs.ts` innehåller de gemensamma posterna.

Uppslaget använder `v.inf === inf`. Grunddata lagrar den gemensamma preteritumböjningen som `ser / ir`. Sökning på `ser` eller `ir` missar därför posten och reservregeln böjer stammarna `s-` respektive tom stam regelbundet. Samma aliasfel finns i imperfekt konjunktiv.

| Kontrollfall | Genererat facit | Korrekt svar som avvisas |
| --- | --- | --- |
| ser, yo, preteritum | sí | fui |
| ir, ellos, preteritum | ieron | fueron |
| ser, yo, imperfekt konjunktiv | siera | fuera |
| dormir, él, preteritum | dormió | durmió |
| dormir, nosotros, presens konjunktiv | dormamos | durmamos |
| oír, yo, perfekt | he oido | he oído |
| oír, yo, presens konjunktiv | oa | oiga |
| conseguir, yo, presens konjunktiv | consegua | consiga |
| levantarse, tú, positiv imperativ | levanta | levántate |

De två arbetssätten skriver och pusslar mot samma tabell och är båda påverkade. Snabbdrillens gamla verbposter och dagens repetition går via andra kodvägar och har inte just detta aliasfel.

**Lösning:** Inför kanoniska verb-ID:n och uttryckliga alias. Använd ett gemensamt uppslag för tabeller, snabbdrill och repetition. Tillåt reservgenerering endast för verifierade regelklasser. Modellera stamväxling, stavningsväxling, accent, oregelbundet particip och reflexiva klitiker uttryckligen. Saknas kvalitetssäkrat facit ska kombinationen vara otillgänglig eller märkt som saknad; visa aldrig en gissning som rätt svar.

**Godkännande:** Båda verben ger hela fui-serien och fuera-serien för alla sex personer. Ovanstående exempel och negativa kontrollfall testas mot oberoende facit. Alla 63 verb och alla valbara modus/tempus måste klassificeras som verifierade eller uttryckligen otillgängliga. Reflexiv imperativ ska behålla rätt pronomen, position och accent.

### P1 — Inbäddade miniövningar följer fel komponentkontrakt

**Kod:** `components/mdx/MiniQuiz.tsx:20–36`, `components/mdx/MdxComponents.tsx` och de berörda MDX-filerna i evidenslistan.

Komponenten kräver `questions: [{prompt, options, answer, explanation}]`. 110 parsade anrop använder bland annat `question`, `options`, `correctIndex` och `explanation` direkt. Ingen adapter finns i MDX-mappningen. När en sådan komponent renderas är `questions` odefinierad och `questions.length` orsakar ett runtimefel.

**Lösning:** Migrera innehållet till ett enda kontrakt, alternativt använd en uttrycklig kompatibilitetsadapter under migrationen. Validera varje MDX-anrop och varje frågas obligatoriska fält före publicering. En defensiv renderingsgräns får hindra att en felaktig övning fäller hela artikeln, men får inte dölja innehållsfel från byggkontrollen.

**Godkännande:** Alla inbäddade anrop kan parsas och schemavalideras; de kan öppnas, besvaras och avslutas i båda läslägena. Centrala lärstigsfrågor och inbäddade frågor testas var för sig.

### P1 — MDX-syntax kan hindra att artiklar och övningar laddas

23 filer misslyckas i parserkontrollen. Exempel: en rå pil `<──>` i `kontroll-och-hojningskonstruktioner.mdx` läses som JSX. Flera filer innehåller LaTeX-uttryck med klamrar, medan renderingen saknar en matematikparser. Full lista och parserpositioner finns i `ovriga-ovningar.json`; positionerna avser texten efter borttaget frontmatter.

**Lösning:** Escapa eller ersätt text som misstolkas som JSX. Välj konsekvent om matematik ska återges med stöd för matematiksyntax eller skrivas som vanlig text/kod. Kontrollera alla filer med produktionens faktiska MDX-kompilator; gör inga blinda globala ersättningar av klamrar.

**Godkännande:** Samtliga innehållsfiler kompileras, båda innehållsversionerna provas och ett fullständigt produktionsbygge lyckas.

### P2 — Likvärdiga Unicodeformer avvisas

**Kod:** `tidy` i snabbdrillen, `cleanWritten` i Glosdrillen och `clean` i repetitionssessionen saknar NFC-normalisering. Ett visuellt identiskt `café`, skrivet med kombinerande accent (NFD), avvisas av Glosdrillens faktiska bedömningsfunktion. Den felaktiga återkopplingen säger att accenttecknet saknas eller sitter fel.

**Lösning:** Återanvänd en gemensam normalisering med NFC och konsekvent blankstegshantering. Behåll betydelseskiljande accenter, ñ och ü. Accentlös jämförelse får bara ge diagnostisk återkoppling, aldrig automatiskt full poäng. Skilj ñ från vanliga accentfel.

**Godkännande:** NFC och NFD accepteras som samma svar i alla skrivövningar och repetition. `hablo/habló`, `ano/año` och `tu/tú` förblir olika. Artikelkrav ska vara uttryckliga per uppgift.

### P2 — Godtagna -se-former saknas i verbtabeller

`buildVerbTable` kommenterar att båda imperfektkonjunktivvarianterna ska tillåtas men returnerar endast `[form]`. Ett öppet uppslag av typen ”Imperfekt konjunktiv” avvisar exempelvis `hablase` när facit är `hablara`.

**Lösning:** Lägg in kvalitetssäkrade alternativ. Skilj öppna uppgifter från Tabellpusslets uttryckligt avgränsade ”-ra-formerna” och ”-se-formerna”; där är specifik variant en del av uppgiften.

**Godkännande:** Båda varianter godtas där frågan tillåter dem, utan att fel stam eller fel person godtas.

### P2 — Konstruktionsdrillens luckor och blandning

12 av 22 uppgifter använder `[1]` och `[2]`, men `renderSentencePrompt` känner bara igen `{{1}}` och `{{2}}`. Luckornas placering och inlineåterkoppling blir därför fel, även om separata svarskontroller kan fungera.

Blandningsfunktionen sorterar på tredje tecknet och ID-längden. Samtliga uppgifter inom var och en av de sex kategorierna får samma sorteringsnyckel, så kategorins ordning förändras inte.

**Lösning:** Standardisera och validera luckmarkörer mot målsvarens ID:n. Använd en riktig Fisher–Yates-blandning med injicerbar slumpkälla för tester. Granska dessutom gränssnittets ”valfria analys”: en felaktig valfri analys gör i dag hela målsvaret fel trots korrekt verb/preposition. Bestäm och kommunicera hur den ska påverka resultatet.

**Godkännande:** Varje mål har exakt en avsedd lucka, inga råa markörer visas och återkoppling hamnar vid rätt mål. Blandning ändrar ordningen för en kontrollerad testsekvens utan att tappa eller duplicera uppgifter.

### P2 — Meningsbyggets alternativa lösningar är inte byggbara

13 alternativa facitsekvenser kräver ändrade versaler, skiljetecken eller bitgränser. Användaren kan bara flytta de fasta bitarna, och `checkSentenceOrder` jämför exakt text. Exempelvis kan `Hoy no se lo doy.` inte byggas av bitarna `No`, `se lo`, `doy`, `hoy.`. `syn-dis-02` kräver dessutom att `nosotros ayer.` delas upp för att bilda det alternativa facit.

**Lösning:** Separera bitarnas identitet från deras slutliga presentation. Antingen definieras samtliga alternativ som permutationer av exakt samma bit-ID:n, eller så ändras uppdelningen så alla godtagna ordningar blir möjliga. Hantera meningsinitial versal och sluttecken vid presentation. Normalisera inte bort verkliga syntaktiska fel.

**Godkännande:** Varje deklarerat facit kan nås genom användarens faktiska operationer. Alla tillåtna ordningar godtas och felplacerad negation eller splittrade klitiska kluster avvisas. Samtliga 30 uppgifter får minst en testad lösning.

### P3 — Missvisande etikett i Tabellpusslet

Raden ”Slutar på -n med accent (joven)” beskriver singularformen fel: `joven` saknar grafisk accent; plural är `jóvenes`. Själva cellernas former är korrekta.

**Lösning:** Skriv exempelvis ”joven → jóvenes: accent i plural” och behåll facit. Skilj kvaliteten på instruktioner från kvaliteten på svarsceller i granskningen.

## Genomförande i rätt ordning

1. **Säkra facit omedelbart.** Stoppa osäker generering i tabellstudien, lägg regressionsfall för ser/ir och ovanstående stam-/accent-/reflexivfel innan implementationen ändras. Ändra inte rättningsjämförelsen för att acceptera felaktigt facit.
2. **Återställ laddningsbarhet.** Rätta MiniQuiz-kontraktet och MDX-syntaxen. Gör parser-, schema- och renderingskontroller obligatoriska för innehållet.
3. **Samla bedömningsregler.** Ett gemensamt bedömningslager för Unicode, uttryckliga alternativ och artikelkrav. Behåll separata pedagogiska policyer där olika uppgifter faktiskt kräver olika svar.
4. **Rätta övriga övningars kontrakt.** Luck-ID:n, nåbara meningsordningar, blandning och den felaktiga etiketten. Lägg datavalidering som inte bara jämför en datakälla med sig själv.
5. **Validera språk och flöden.** Kontrollera varje tillgängligt verbparadigm mot extern normkälla. Granska alla glosors betydelser och rimliga synonymer samt samtliga frågor/förklaringar redaktionellt. Kör snabbdrill, alla tabellmodus i skriv- och pusselläge, samtliga tabellpussel, alla konstruktionskategorier, meningsbyggnad, båda gloslägena, miniövningar och repetition på dator och mobil.
6. **Kontrollera lagrade resultat och leverera.** Tabellstudiens aktuella anrop saknar `onCheck` och sparar inte dessa felbedömningar i snabbdrillens framsteg. Någon generell rensning av framsteg motiveras därför inte av fui-felet. Undersök eventuella Unicodeorsakade felposter separat; gör en riktad, versionsstyrd korrigering om sådan behövs. Bevara övriga framsteg. Kör fullständigt bygge och regressioner före publicering.

## Reproducerbara underlag

- Kör `node scripts/audit-exercises.cjs` från repo-roten. Skriptet läser produktionsfiler men ändrar dem inte. Diagnostik skrivs till `/tmp/omspanska-audit.json` och `/tmp/omspanska-audit-extra.json`. Exitkod 1 betyder att fel hittats och är förväntad i nuläget.
- `verbtabeller.json`: inventering, aliasavvikelser och faktiska genererade exempel.
- `ovriga-ovningar.json`: åtta negativa regressionsresultat, alla berörda luckuppgifter, omöjliga meningsalternativ, MDX-filer, komponentfel och Unicodeexemplet.
- `npm run typecheck`: godkänt under granskningen. TypeScript kontrollerar inte att MDX-innehållets propnamn är rätt.
- `npm run audit:verbs`: godkänt trots de påvisade tabellfelen. Den måste breddas till de kodvägar användaren faktiskt kör och till facit som inte genereras av samma regel som testas.

## Språkliga normkällor

- [RAE: conjugaciones verbales](https://www.rae.es/diccionario-estudiante/docs/conjugaciones-verbales.pdf) innehåller böjningsmodeller för bland annat ser, ir, dormir och oír, inklusive stamväxling och konjunktivvarianter.
- [FundéuRAE: imperativo, verbos reflejos](https://www.fundeu.es/consulta/imperativo-verbos-reflejos-2482/) förklarar reflexiva imperativformer och pronomenanslutning.

Tekniska slutsatser bygger på den lokala koden och reproduktionerna; normkällorna används för språkliga förväntningar.
