# Om Spanska – ny visuell riktning

## Läsning av referenserna

**Opero, första bilden:** Den panoramiska bilden bär stämningen medan den vita navigationen blir ett lugnt och tydligt lager. En ljus partikelvirvel ger både riktning och djup. Huvudrubriken kommer under bilden och behöver därför inte konkurrera med den. Kompositionen växlar mellan luftiga, ljusa textytor och ett mörkt färgfält där illustration och förklaring möts. Typografin är stor, enkel och utan seriffer. Små kantlinjer håller ihop sektionerna utan att göra dem till tunga kort.

**Aeye, andra bilden:** Det mörka rutnätet och de blå pixlarna signalerar beräkning, precision och digitala system. Den stora rubriken kombinerar vanlig sans med ett tekniskt markerat uttryck. Små monospaceetiketter, positionsnummer och pilar ger en sekundär informationsnivå. Längre ned skapar vita ytor, tunna linjer och jämna kort en tydlig rytm. Illustrationerna fungerar som begreppsbilder, inte som foton av personer.

## Översättning till Om Spanska

Startsidan använder ett genererat panoramafält i vinrött, korall och guld. Ljusströmmarna representerar sammanhang och språkets mönster. Ett diskret rutnät och små pixelmarkörer hämtar precisionen från den andra bilden. Bilden är dekorativ; webbplatsen beskriver inga nya AI-funktioner.

Rubriken **Allt / om spanska**, den befintliga meningsplanschen, de fyra huvudingångarna, grammatikregistret och alla övningslänkar är kvar. Rubriken har två rader och kursiv betoning med gul markering. Meningsplanschen visar ett faktiskt språkexempel och fyller därför en annan roll än den stämningsskapande bilden.

Sidtyperna delar färger, navigering, typografi och linjer, men anpassas efter uppgiften:

- **Startsida:** panoramabild, stor introduktion, fyra ingångar, mörkt ämnesregister och jämna övningskort.
- **Grammatikregister:** tydlig rubrik, ämneshopp och vinröda avdelningsrubriker. Genomgångarnas namn, nivåer och koder ligger i läsbara rader.
- **Genomgång:** bredare rubrik, sammanhållen ingress och diskret metadata. Befintliga exempel, tabeller, snabbkollar och innehållsnavigering behålls.
- **Övningar, lärstig och framsteg:** ljusa arbetsytor, tydliga val och samma röda/gula accenter. Rätt/fel har fortsatt egna färger.
- **Blogg:** redaktionell typografi och luftiga läsytor, sammanhållna av paletten.
- **Footer:** ljus och lugn länkkatalog med en smal röd/gul/korallfärgad kant.

## Färger och typografi

| Funktion | Färg |
| --- | --- |
| Djup vinröd yta | `#35131c` |
| Primär röd accent | `#a93135` |
| Korall | `#e35846` |
| Saffransgul | `#f3bf43` |
| Varm bakgrund | `#fffdf9` |
| Text | `#21191b` |
| Sekundär text | `#61585a` |
| Tunna linjer | `#e6dedd` |

Arial/Helvetica används för gränssnitt och rubriker. Courier används sparsamt för tekniska etiketter, koder och övningsnotation. Georgia finns kvar där litterärt innehåll behöver en separat läsrytm. Systemtypsnitt undviker externa fontanrop.

På mindre skärmar staplas sektionerna, ämnesregistret får färre kolumner och navigationen blir en meny. Övningskorten delar rubrik- och beskrivningsrader på breda skärmar. Konstruktionsdrillens mjuka bindestreck finns kvar.

## Bildresurs och ursprung

Projektresurs: `public/img/rebrand/language-flow.png`.

Skapad med OpenAI ImageGen för denna design. Referensbildernas faktiska bildmaterial har inte kopierats in i webbplatsen.

Slutlig bildprompt:

> Use case: stylized-concept. Create a premium ultra-wide website hero background artwork for a Spanish language learning reference website. No text, letters, logos, UI or typography. A dark oxblood burgundy and near-black void filled with an expansive flowing vortex of tiny saffron golden and warm ivory particles, delicate luminous threads sweeping from lower left toward a bright soft golden focal point slightly right of center, then fanning out into rich crimson and coral red on the right. Evocative of language, connected knowledge, intelligent networks and the warm Spanish sun, sophisticated editorial art direction, subtle analog grain and depth, almost photographic long exposure light painting crossed with computational generative art. A few faint geometric pixel fragments integrated far in the background, no literal robots or brains. High contrast dark red top and bottom, warm radiant middle. Cinematic landscape aspect ratio approximately 3:1, exceptionally detailed fine texture, elegant not garish, no objects, no interface. Intended as a full bleed panoramic masthead image.

## Bevarande och kontroll

Före ändringen beräknades filfingeravtryck för `content`, `content_lattsam`, `data` och `lib`. Efter designändringen var samtliga **334 filer identiska**. Ingen genomgång, övningsdata, rättningslogik eller innehållsfil har ändrats. Startsidan har fått ett dekorativt bildfält; dess tidigare text och innehållssektioner finns kvar. Fördjupningslänken i startsidans register pekar nu på den befintliga fördjupningssektionens riktiga ankare.

Designen har granskats i webbläsare på dator och mobil. Sökning, mobilmeny och grammatiklägen har kontrollerats. Kontrollerna gäller design och befintlig funktion i de provade flödena, inte en ny fullständig språkgranskning av alla övningssvar.

- Mobilkontroll vid 390 px: startsida och 13 huvuddelar. Två överflöden rättades och återkontrollerades vid 320 px.
- Visuell kontroll vid 768 och 1440 px, inklusive genomgång med sidomeny och innehållsförteckning.
- TypeScript-kontroll godkänd.
- Produktionsbygget genererar 231 sidor utan fel.
- SEO- och länkkontrollen godkänd: 562 interna innehållslänkar, 0 fel och 0 varningar.
- Inga nya beroenden eller externa fonttjänster.
