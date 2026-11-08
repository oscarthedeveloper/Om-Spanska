# Om-Spanska: åtgärdsplan för Lättsam och Rigorös

Datum: 2026-11-08  
Dokumenttyp: arbetsunderlag för en AI som ska genomföra ändringarna  
Status: undersökning och rekommenderad genomförandeplan; inga produktändringar har genomförts som del av undersökningen.

## 1. Uppdrag och målgrupp

Om-Spanska har fått mycket mer innehåll. Lättsam ska fortfarande vara en trygg och begriplig grammatik för svenska högstadie- och gymnasieelever, från absolut nybörjare till ungefär B1: årskurs 6/7 till steg 4/5 enligt användarens målgruppsbeskrivning.

Genomför sidurvalet och den pedagogiska anpassningen i detta dokument. Lättsam ska ha ett avgränsat, användbart innehåll och förklaringar som fungerar även för en elev som har svårt att förstå grammatik. Rigorös ska behålla de fullständiga genomgångarna, undantagen, analysen och referensmaterialet.

Lättsam ska kunna användas hela vägen till B1. Behåll därför relevanta ämnen som konjunktiv, konditionalis och pluskvamperfekt i begränsad, väl förklarad form. Skilj mellan att ett ämne är användbart och att dess fullständiga system behöver läras ut.

Använd nivåerna A1, A2 och B1 som pedagogisk orientering, inte som en exakt officiell lista över vilka grammatiska konstruktioner varje elev måste behärska. Skolår och kurssteg ska inte likställas mekaniskt med GERS-nivå.

## 2. Arbetsregler för genomförande AI

- Läs aktuella projektinstruktioner och kontrollera arbetskopian innan redigering. Det fanns många befintliga ändringar och nya filer vid undersökningen. Bevara andra pågående arbeten.
- Kontrollera att inventeringen nedan fortfarande stämmer. Utgå från aktuellt innehåll om arbetskopian har utvecklats sedan detta dokument skrevs, och redovisa avvikelser.
- Sidkoderna i tabellerna är innehållsregistrets ID:n. Slå upp dem i `data/registry.json` och koppla dem till innehållsfiler via slug/href. Alla MDX-filer har inte ett eget ID i frontmatter. Gissa inte filnamn från titlar.
- Bevara befintliga URL:er. Att en sida flyttas till Rigorös betyder att dess tillgänglighet i lägena ändras, inte att filen raderas eller URL:en byts.
- Bevara de fullständiga Rigorös-versionerna. Rätta sakfel även där när samma fel förekommer i båda versionerna.
- Skapa eller bearbeta särskilda Lättsam-versioner när de två lägena behöver olika förklaringar. Projektet har redan stöd för `content_lattsam/` och för avsnitt som visas enbart i Rigorös.
- Genomför elevnära ersättningsinnehåll innan avancerade sidor döljs, så att grundläggande uttryck inte försvinner.
- Samordna navigation, sök, lärstig, relaterade länkar och övningar med sidurvalet.
- Ingen publicering, driftsättning, commit eller push ingår i denna plan utan ett sådant uppdrag från användaren.

## 3. Inventering vid undersökningen

Inventeringen omfattade grammatikavsnitten `content/docs` och `content/mer`, inte blogginlägg eller fristående övningssidor.

| Mått | Antal |
| --- | ---: |
| Grammatiksidor totalt | 205 |
| Sidor markerade för enbart Rigorös | 101 |
| Sidor tillgängliga i Lättsam | 104 |
| Lättsam-sidor med egen innehållsversion | 46 |
| Lättsam-sidor med samma grundtext som Rigorös | 58 |
| Synliga Lättsam-sidor med B2/C1 i sajtens register | 14 |

Det rekommenderade urvalet innebär att 34 sidor lämnar Lättsam och 12 sidor får Lättsam-versioner. Det ger 82 tillgängliga sidor i Lättsam och 123 sidor som endast hör till Rigorös, förutsatt oförändrad inventering och före eventuella sammanslagningar. Antalet är en kontrollsumma, inte ett pedagogiskt mål.

Undersökningen var en redaktionell granskning av innehåll, upplägg, förkunskapskrav och visningslogik med närläsning av centrala förklaringar och exempel. Den var inte ett elevtest eller en fullständig språkvetenskaplig faktakontroll av samtliga texter. Genomförandet behöver därför omfatta sakgranskning av de texter som bearbetas.

## 4. Behåll dessa 70 nu synliga sidor i Lättsam

”Behåll” betyder att ämnet ska finnas kvar. Det betyder inte att den nuvarande texten redan är tillräckligt lätt.

| ID | Sidor/ämnen | Omfattning i Lättsam |
| --- | --- | --- |
| G01–G04, G06, G08 | Alfabet, uttal, ordförändringar, betoning, vokaler, satsmelodi | Praktiskt stöd för att läsa och uttala. Visa och låt eleven prova före fonetisk teori. |
| S01–S05 | Genus, artiklar, plural, genitiv, artikelbortfall | Vanliga ord och tydliga grundregler. Förklara artikelbortfall genom exempel som `soy estudiante`. |
| A01–A05 | Kongruens, komparation, ísimo, adjektivets placering, betydelseskiften | Grundböjning först. Begränsat urval av betydelseskiften och förstärkningar som senare steg. |
| R01–R05, R09 | Personliga, reflexiva, kombinerade objekts-, possessiva, demonstrativa och subjektspronomen | Subjektsformer först. Förklara direkt och indirekt objekt var för sig före kombinationer som `se lo`. |
| V01, V06–V08, V10–V11 | Verbintroduktion, imperativ, konjunktiv, perifraser, oregelbundna verb, particip | Vanliga praktiska mönster. Konjunktiv begränsas till en B1-introduktion. |
| T01–T10, T13 | Grundläggande tempus, gerundium, indirekt tal | Tydlig progression. Indirekt tal börjar med `dice que…` och enkla återberättanden. |
| D01–D04 | Adverb, muy/mucho, tan/tanto, aquí/allí/ahí | Betydelse och exempel före ordklassanalys. |
| P01–P06 | Prepositioner, personligt a, rum/riktning, tid, de/con, flerordsuttryck | Vanliga fraser och konkreta situationer. |
| Y01–Y03, Y07 | Meningsbyggnad, frågor, que, opersonliga konstruktioner | Enkla meningar, frågeord, `que` som ”som/att”, `hay` och väderuttryck. |
| B01, B03 | Samordning samt orsaks- och följdsatser | Börja med `y`, `o`, `pero`, `porque` och `así que`. |
| E01–E06 | Ser/estar, por/para, si-satser, negation, apokopering, opersonligt se | Behåll ämnena men begränsa systemen, särskilt si-satser och se. |
| E10–E16, E18–E19 | Vanliga verbval, måste-uttryck, pero/sino, bekräftelser, tidsuttryck, svenska fallgropar, artighet | Vardagliga exempel och korta jämförelser. Fullständig systematik till Rigorös. |

### Särskild kontroll: Futurum II

T08, som i dag kallas Futurum II, handlar om enkel futurumform som `hablaré`, inte om futurum perfekt `habré hablado`. Behåll ämnet på B1 och använd en tydligare elevrubrik, exempelvis ”Framtid med hablaré”. Bevara URL:en. Kontrollera att titel, beskrivning, innehåll och övningar avser samma konstruktion.

### Särskild kontroll: överlappande pronomeninnehåll

R09 kan fungera som första steg om subjektspronomen, medan R01 ger en successiv fortsättning. Samordna sidorna så att de inte ger två konkurrerande introduktioner med olika termer. R03 ska förutsätta att eleven först har fått förklaringar till de två objekttyperna.

## 5. Flytta dessa 34 sidor till Rigorös som självständiga genomgångar

Bevara det angivna grundinnehållet i Lättsam på relevanta enklare sidor. Det är de fullständiga genomgångarna och analysnivån som ska lämna Lättsam.

| ID | Sida/område | Skäl och innehåll att bevara i Lättsam |
| --- | --- | --- |
| G07 | Konsonanter och assimilation | Allofoner och artikulationsanalys är för avancerat. Behåll enkla uttalsråd, exempelvis om b/v, på G02. |
| A06–A07 | Substantiverade adjektiv och nominal ellips; adjektivens prepositionsrektion | Systematiken är för omfattande. Lär ut vanliga fraser där de behövs. |
| S06–S08 | Neutralt lo; kollektivsubstantiv och partitiva uttryck; sammansatta substantiv och apposition | Behåll exempelvis `lo importante` och `la gente es` på enklare sidor. |
| R10–R11 | Kvantifierande pronomen och artikelord; ello och neutrala demonstrativer | Vanliga mängdord hanteras i R08. `Esto/eso` hanteras i R05. En särskild analys av ello behövs inte. |
| M01, M02, M05 | Indikativ kontra konjunktiv; presens konjunktiv i detalj; konjunktiv i substantiviska bisatser | Samla det elevnära innehållet på V07. Undvik flera parallella teoretiska introduktioner. |
| M03, M04, M06 | Imperfekt konjunktiv; perfekt/pluskvamperfekt konjunktiv; konjunktiv i relativsatser och adverbial | Fullständiga paradigm och användningssystem ligger utanför Lättsams kärna. |
| M07–M09 | Händelse-/tillståndspassiv; passiv reflexiv kontra opersonligt se; medeldiates/oförutsedda händelser | Behåll vanliga uttryck och enkel förståelse av se, men inte diatesanalys. |
| V12–V14 | Förändringsverb; betydelseskiftande reflexiva verb; verbrektion | Sex sätt att ”bli”, aktionsart och systematisk rektion är för mycket. Vanliga uttryck som `irse` och `empezar a` lärs separat. |
| T11–T12 | Pretérito anterior/litterära tempus; tempusföljd i bisatser | Tydliga Rigorös-ämnen. |
| P07 | Dubbla prepositioner | Uttryck som `para con` och `por entre` är inte centrala för målgruppen. |
| Y04–Y06 | Subjektets placering/inversion; klitisk fördubbling; emfas/utbrytningssatser | Informationsstruktur och syntaktisk analys hör till Rigorös. Vanliga meningsmönster får enkla exempel i Lättsam. |
| B02, B04 | Tidssatser; avsikts- och villkorssatser | Behåll vanliga cuando-mönster på V07 där konjunktiv introduceras, `para + infinitiv` på E02 och enkla si-satser på E03. |
| B05–B08 | Medgivandesatser; fullständig relativsatsöversikt; jämförelsesatser/korrelat; satsförkortningar | Behåll grundläggande que på Y03 och jämförelser på A02/D03. |
| E17, E20 | Affektiva suffix; nominalstil kontra verbalstil | Enstaka vanliga -ito-uttryck kan förekomma. Suffixsystem och nominaliseringar hör till Rigorös. |

### Fortsätt att hålla dessa befintliga sidor i Rigorös

- Samtliga 85 sidor under Fördjupning, X001–X085.
- V02: Verbkonstruktion och rektion.
- R06: Den fullständiga genomgången av relativa pronomen. Grundläggande relativsatser finns på Y03 i Lättsam.
- E07: Ordbildning.
- E08: Den fullständiga genomgången av Spanskamerikansk spanska. Enkel orientering om variation ska ändå finnas i Lättsam, exempelvis på G02 och E19.

Detta omfattar de 89 befintliga Rigorös-sidor som ska fortsätta vara exklusiva för läget. De övriga 12 befintliga Rigorös-sidorna får Lättsam-versioner enligt nästa avsnitt.

## 6. Ge dessa 12 nu dolda sidor Lättsam-versioner

Gör inte bara sidorna synliga med nuvarande fullständiga text. Skapa avgränsade, pedagogiska versioner.

| ID | Sida | Lättsam-innehåll |
| --- | --- | --- |
| G05 | Skrivregler | Fråge-/utropstecken, stor/liten bokstav, enkla datum och klockslag. |
| N01 | Grundtal | Ålder, priser, telefonnummer och årtal. Börja med ett litet talområde och bygg vidare. |
| N02 | Ordningstal | Vanliga former som primero, segundo och tercero i praktiska situationer. |
| N03 | Procent och bråk | Frivillig fortsättning: medio, priser och enkla procentangivelser. Full matematisk terminologi stannar i Rigorös. |
| R07 | Frågeord | Qué, quién, dónde, cuándo, cómo, cuánto och por qué. Tidig och tydlig ingång. |
| R08 | Indefinita pronomen | Någon, ingen, något, inget, annan och alla. Begränsad systematik. |
| V03 | Verb som gustar | Me gusta/me gustan, därefter te gusta/le gusta. Introduceras tidigt. |
| V04 | Reflexiva verb | Me llamo, me levanto, me ducho och grundläggande böjning. Samordna med R02. |
| V05 | Infinitiv | Grundform samt vanliga mönster som quiero comer och voy a estudiar. |
| V09 | Modala hjälpverb | Poder, querer, tener que och enkla exempel med deber. |
| D05 | Tidsadverb | Hoy, ayer, mañana, siempre, nunca, todavía och ya. |
| E09 | Grammatiska termer | Kort hjälpreda med svenska förklaringar och ett exempel per begrepp. Full fackordlista kvar i Rigorös. |

Observera att kategorin Räkneord också är markerad som Rigorös. När N01–N03 blir tillgängliga i Lättsam måste kategorins visningsregler uppdateras så att sidorna faktiskt går att hitta.

## 7. Avgränsa blandade sidor på avsnittsnivå

| Ämne | Behåll i Lättsam | Till Rigorös |
| --- | --- | --- |
| Konjunktiv, V07 | Några vanliga presensmönster, exempelvis quiero que och es importante que; enkel bildning; vanliga former. | Imperfekt, sammansatta former, fullständiga undantag och modusanalyser. |
| Si-satser, E03 | Börja med Si tengo tiempo, voy… Ett vanligt hypotetiskt mönster kan komma som sen, frivillig B1-fortsättning. | Fullständigt tresystem, kontrafaktisk dåtid, kombinationstabeller och systematisk träning i dessa former. |
| Imperativ, V06 | Vanliga uppmaningar, några oregelbundna former och därefter enkla nekande uppmaningar. | Samlad behandling av alla personer, pronomenkombinationer och specialfall. |
| Perifraser, V08 | Ir a, tener que, acabar de, empezar a och volver a. | Systematiska jämförelser av många aspektuella konstruktioner. |
| Oregelbundna verb, V10 | Vanliga verb och de former eleven arbetar med. Tydlig uppdelning efter tempus. | Samtidig presentation av avancerade former, särskilt imperfekt och sammansatt konjunktiv. |
| Opersonligt se, E06 | ¿Cómo se dice…?, se habla español och se venden… med tydliga exempel. | Full analys av subjekt, objekt, passiv och alternativa konstruktioner. |
| Particip, V11 | -ado/-ido, vanliga oregelbundna former och skillnaden mellan he cerrado och está cerrada. | Dubbla particip och omfattande funktionsklassificering. |
| Uttal och accenter | Praktisk betoning, vanliga ljud och användbara accentmönster. | IPA som förkunskapskrav, allofonisk analys, triftonger och detaljerad taxonomi. |
| Indirekt tal, T13 | Dice que, vanliga personbyten och några enkla exempel i dåtid. | Fullständig tempusmatris och systematiska deiktiska förskjutningar. |
| Por/para, E02 | Mål, mottagare, orsak, väg och några vanliga fasta uttryck. | Fullständig betydelselista och många subtila betydelsekontraster samtidigt. |

## 8. Pedagogisk standard för Lättsam

### Progression inom läget

Gör det tydligt vad som är första steg, fortsatt träning och B1-fortsättning. En nybörjare ska inte uppfatta alla Lättsam-sidor som samtidiga förkunskapskrav. Återanvänd och anpassa befintlig Lärstig i stället för att införa en konkurrerande huvudstruktur.

### Modell för varje bearbetad sida

1. Börja med en bekant situation och ett kort spanskt exempel med svensk översättning.
2. Förklara vad eleven ska kunna efter avsnittet.
3. Visa en regel och ett genomarbetat exempel.
4. Förklara nya termer när de behövs. Förutsätt inte kunskap om svensk skolgrammatik.
5. Ge några exempel där bara den viktiga detaljen ändras.
6. Låt eleven prova samma mönster med återkoppling som förklarar svaret.
7. Lägg vanliga variationer efter grundträningen.
8. Hänvisa till Rigorös när förklaringen kräver ett nytt större system.

Längre text kan vara lättare om den ger nödvändiga mellansteg. Förkorta inte genom att ta bort själva förklaringen.

### Språk, exempel och ton

- Skriv exempelvis ”Adjektivet ändras så att det passar ordet det beskriver” före termerna kongruens, genus och numerus.
- Använd skola, kompisar, fritid, familj, mat och resor som huvudsakliga exempelmiljöer.
- Låt inte nya exempel samtidigt kräva svårt ordförråd, obekanta tempus och avancerad meningsbyggnad.
- Undvik stora tabeller som första förklaring. Referenstabeller ska vara tydligt skilda från det eleven ska börja med.
- Förklara vad eleven kan börja med och vad som kan vänta.
- Ersätt stressande formuleringar som ”GROVT FEL”, ”järnhård regel” och ”måste kunna böjas utantill” med lugna och konkreta instruktioner.
- Undvik absoluta regler som blir sakligt missvisande. Avgränsa regeln till konstruktionen som faktiskt lärs ut.
- Emojier är inte en ersättning för begriplig förklaring och tydlig progression.
- Fullständiga teorier, historiska förklaringar, normdiskussioner och undantagskataloger hör till Rigorös.

### Prioriterade omskrivningar

| Sida | Problem att lösa |
| --- | --- |
| V01 Verbintroduktion | Nuvarande Lättsam-text går redan igenom person, tre verbgrupper, flera tempus och konjunktiv. Begränsa första steget till verb, grundform och personböjning. |
| R01 Personliga pronomen | Fyra system presenteras tillsammans. Dela upp förklaringen i steg och samordna med R09 och R03. |
| T01 Presens | Grundböjning följs av många mönster och en stor tabell med 17 oregelbundna verb. Gör en tydlig första läsväg och separera referensmaterial. |
| V07 Konjunktiv | Nuvarande Lättsam-version innehåller även imperfekt och sammansatta former. Begränsa enligt avsnitt 7. |
| R09 Subjektspronomen | Börjar med pro-drop och verbmorfologi trots A1-märkning. Börja med hablo español och förklara varför yo ofta kan utelämnas. |
| Y03 Que | Fackdefinitioner och avancerade exempel kommer för tidigt. Börja med enkla exempel på qué, que som ”som” och que som ”att”, var för sig. |
| G02 Uttal | IPA och en uppmaning att rulla r ska inte vara ingångskrav. Ge tillgängliga praktiska förklaringar. |

Använd Lättsam-versionerna av T06 Pluskvamperfekt och T04 Preteritum eller imperfekt som förebilder för konkreta situationer och förklaring av betydelse. Kopiera inte eventuella kvarvarande brister utan egen granskning.

## 9. Sakgranskning och kända fel

Granska terminologi, böjning, accenttecken, översättningar och förenklade regler i alla texter som bearbetas. Kontrollera samma sak i kopplade övningar.

Kända exempel som behöver rättas:

- `content_lattsam/docs/Verb/Imperativ.mdx` innehåller `Dáme` och en minnesregel som bygger accentplacering på antal bokstäver. Dame skrivs utan accent. Ersätt bokstavsräkningen med korrekt stöd för betoning och allmänna accentregler.
- `content_lattsam/docs/Verb/Tempus/Perfekt.mdx` översätter Has trabajado med ”Har ni jobbat” och Hemos puesto la mesa med ”Jag har dukat bordet”. Rätta personöverensstämmelsen.
- `content_lattsam/docs/Adverb/Muy & mucho.mdx` placerar ett exempel med muchos under Muy. Gör exemplens placering och förklaring konsekvent.
- Kontrollera påståendet att de flesta spanska adverb slutar på -mente i `content_lattsam/docs/Adverb/Användning.mdx`. Presentera -mente som ett vanligt bildningsmönster, utan en obestyrkt generalisering om alla adverb.
- Granska generaliseringar om ser/estar, si, passiv, ordföljd och negation extra noga. Vardagliga tumregler måste avgränsas till de användningar de beskriver.
- Kontrollera metadata mot faktiskt sidinnehåll. Exempelvis beskriver registrets A05-titel betydelseskiften efter position, medan den granskade filen behandlar ser/estar med adjektiv.

## 10. Visningslogik och navigering

Relevanta ingångar i den granskade implementationen:

- `lib/content.ts`: läser grundinnehåll, Lättsam-varianter, metadata, sidomenyer och föregående/nästa.
- `lib/grammar-mode.ts`: valt grammatikläge.
- `components/Sidebar.tsx` och `components/GrammarDirectory.tsx`: filtrering av sidor.
- `app/docs/[...slug]/page.tsx` och `app/mer/[...slug]/page.tsx`: val av sidinnehåll.
- `components/mdx/Rigoros.tsx` och tillhörande CSS: avsnitt som bara visas i Rigorös.
- `components/RigorosBanner.tsx`: meddelande vid besök på en Rigorös-sida.
- `components/TableOfContents.tsx`: innehållsförteckning.
- `scripts/build-search-index.mjs` och `components/SearchDialog.tsx`: sökindex och sökträffar.
- `lib/learning-path.ts`, övningsdata och övningskomponenter: elevens fortsatta väg.

Åtgärda följande som del av genomförandet:

1. En sida utan särskild Lättsam-version använder i dag grundtexten. Säkerställ att kvarvarande delade texter faktiskt är lämpliga i båda lägena; annars behövs en variant eller en avsnittsavgränsning.
2. En Rigorös-markering döljer navigationen men hindrar i dag inte att hela texten visas via direktlänk. I Lättsam ska en sådan länk visa en begriplig övergång med möjlighet att välja Rigorös, utan att den avancerade genomgången redan visas. Bevara sidans URL och tillgången i Rigorös.
3. Sökindexets brödtext och underrubriker hämtas i dag från grundversionen även när en Lättsam-version finns. Lättsam-sökning ska matcha och visa rätt version och ska inte använda dolda fördjupningsavsnitt som elevutdrag.
4. Granska hur rigoros-värden parsas i indexbyggaren. En sträng med värdet "false" får inte behandlas som sann enbart för att strängen är icke-tom.
5. Säkerställ att innehållsförteckningen bara visar aktuella, synliga avsnitt och att ankarlänkar fungerar efter lägesbyte.
6. Sidomeny, grammatikkatalog och föregående/nästa ska använda samma urval. Kontrollera även kategoriflaggor, särskilt Räkneord.
7. Uppdatera inaktuella fasta antal, exempelvis formuleringen om ”samtliga 62 genomgångar”. Använd aktuell beräkning där det är rimligt.
8. Se till att grundläggande sidor under Mer grammatik inte automatiskt beskrivs som avancerad analys. I den granskade LessonHeader räckte även E-prefixet för sådan märkning.
9. Anpassa titlar, kortbeskrivningar och nivåangivelser till den version eleven läser. Sidans metadata ska inte börja med fackord som den lättsamma texten försöker undvika.
10. Kontrollera länkar från blogginlägg, relaterade lektioner och andra ingångar. En övergång till Rigorös ska vara begriplig och inte råka kringgå elevlägets avgränsning.

Implementera detta inom projektets befintliga struktur. En fullständig teknisk ombyggnad är inte ett mål i sig.

## 11. Övningar och Lärstig

- Samordna varje bearbetad förklaring med dess inbäddade övning och eventuella MiniQuiz, Drill, tabeller och diagnoser.
- Kontrollera särskilt att V07 och E03 inte fortsätter att föreslå träning på imperfekt eller sammansatt konjunktiv som ordinarie nästa steg i Lättsam.
- En övning som används i Lättsam ska pröva det eleven just har fått förklarat, med begripligt ordförråd.
- Avancerad träning i fristående verktyg kan finnas kvar, men ska vara tydligt avgränsad och inte blandas in som obligatorisk grundträning.
- Granska Verbdrillen, Meningsbygget, Konstruktionsdrillen och övriga aktuella verktyg utifrån hur de nås från Lättsam. Använd aktuell implementation som underlag; anta inte att alla verktyg redan följer grammatikläget.
- Gör frågeord, räkneord, gustar och användbara verbmönster lättare att hitta tidigt i lärvägen. Placera grundläggande infinitivförståelse före konstruktioner som förutsätter den.
- Bevara befintliga elevframsteg där det är möjligt. Ändra inte ID:n eller lagringsnycklar utan behov och en genomtänkt hantering.

## 12. Rekommenderad arbetsordning

1. Inventera aktuella sidor, varianter, kategorier, länkar och övningskopplingar. Stäm av ID:n och antal mot detta dokument.
2. Skapa de 12 nya Lättsam-versionerna, med högsta prioritet för frågeord, grundtal, gustar, infinitiv, reflexiva verb och modala hjälpverb.
3. Bearbeta verbintroduktion, pronomen och presens så att de kan läsas med få förkunskaper.
4. Bearbeta återstående sidor i behåll-listan och avgränsa avsnitten enligt tabellen. Säkerställ att användbara delar från sidorna som ska flyttas finns kvar på lämpliga grundsidor.
5. Flytta de 34 fullständiga genomgångarna till Rigorös i visningsreglerna. Bevara innehåll och URL:er.
6. Samordna metadata, sök, navigation, direktlänkar, övningar och Lärstig.
7. Sakgranska och verifiera funktion och innehåll i båda lägena. Rätta brister före överlämning.
8. Redovisa genomförda ändringar, validering och eventuella kvarstående avvikelser. Påstå inte att något är färdigt om det bara är omklassificerat utan nödvändig textbearbetning.

## 13. Godkännandekriterier och verifiering

### Innehåll

- Alla 205 ursprungliga sidor har ett spårbart beslut: 70 behållna i Lättsam, 34 överförda till Rigorös, 12 återinförda med Lättsam-version, 89 fortsatt exklusiva för Rigorös. Dokumentera förändrad inventering eller motiverade sammanslagningar.
- Samtliga 82 föreslagna Lättsam-sidor har antingen en granskad gemensam text eller en fungerande särskild version.
- Vardagsuttrycken som ska bevaras från avancerade sidor går fortfarande att hitta i Lättsam.
- Grundläggande begrepp förklaras före användning. B1-avsnitt framgår som senare steg.
- Kända språkfel är rättade och bearbetade texter/övningar är sakgranskade.
- Rigorös behåller sitt fullständiga innehåll.

### Funktion

- Verifiera sidurvalet i sidomeny, katalog, sök och föregående/nästa i båda lägena.
- Kontrollera direktbesök på en Rigorös-sida med Lättsam valt och övergången till Rigorös.
- Kontrollera lägesbyte på en sida med två versioner samt en sida med avsnitt för enbart Rigorös.
- Kontrollera innehållsförteckning, ankarlänkar, elevrubriker, beskrivningar och relaterade länkar.
- Kontrollera att Räkneord syns i Lättsam och att sökutdrag återger Lättsam-text.
- Kontrollera att uppföljande övningar håller samma omfattning som förklaringen.
- Verifiera ett representativt urval på mobil och större skärm, särskilt tabeller och stegvisa förklaringar.
- Kör projektets relevanta tillgängliga kontroller för typer, bygge, MDX, länkar och sökindex. Läs aktuella skript i package.json innan kommandon väljs. Lägg till riktade tester om urvals- eller visningslogiken ändras; skapa inte mekaniska tester för varje omskrivet stycke.

### Slutredovisning från genomförande AI

Lämna en kort rapport med slutligt sidurval och antal, vilka texter och avsnitt som bearbetats, hur navigation/sök/övningar samordnats, vilka kontroller som genomförts samt eventuella kvarvarande begränsningar. Länka till viktiga ändrade filer. Redovisa skillnader mot planen uttryckligen.

## 14. Referenser för bedömningen

- [Europarådet: kvalitativa aspekter av språkanvändning, inklusive B1](https://www.coe.int/en/web/common-european-framework-reference-languages/table-3-cefr-3.3-common-reference-levels-qualitative-aspects-of-spoken-language-use)
- [Skolverket: GERS och kopplingen till svenska kurs- och ämnesplaner](https://www.skolverket.se/kompetensutveckling/stod-i-arbetet/gemensam-europeisk-referensram-for-sprak-gers)
- [FundéuRAE: dame och dile skrivs utan accent enligt allmänna accentregler](https://www.fundeu.es/consulta/dame-dile-2477/)

Sidurvalet i detta dokument är en pedagogisk rekommendation för Om-Spanskas målgrupp. Det ska inte presenteras för elever som en officiell GERS-förteckning över spansk grammatik.
