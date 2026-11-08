# Design-rebrand: Om Spanska (Dan Flavin Coordinate-Grid System)

Detta dokument beskriver det visuella designsystemet för **Om Spanska**, baserat på Dan Flavins grafiska certifikat på millimeterpapper (*untitled (to the "innovator" of Wheeling Peachblow)*, 1966–1968).

## 1. Grundprincip: Fullbredds-koordinatpapper (Ej "A4-hemsida")
- Hela webbläsarfönstret (`100%` bredd) utgör själva millimeterpappret — utan yttre gallerimarginaler eller inramat A4-ark.
- Varje sida omsluts globalt av:
  - **Övre isblå ramlist (`Navbar`)**: Fullbreddslist i `#d2e3ea` med `1.5px solid #292b25` över-/underkant och vertikala prickade skärningslinjer (`left: 34px`, `right: 34px`).
  - **Sidornas vertikala lysrörsskenor (`#innehall::before` / `::after`)**: Yttre citrongul kant (`6px #ede63b`) → `28px` rutnätskolumn → `1.5px` tuschlinje → `28px` rutnätskolumn → inre Wheeling Peachblow-rosa lysrör (`6px #d86b7c`).
  - **Nedre isblå ramlist & skrivmaskinskolofon (`Footer`)**: Fullbredds isblå list följd av länkregister och 6-radig skrivmaskinskolofon på celadongrönt rutnät med blyertssignatur (SVG) och blindpräglat sigill.

## 2. Färgpalett & Ytor
- **Pappersbas (`--canvas`)**: `#f1efe1` (varm elfenbensvit/off-white teknisk pappersbas).
- **Koordinatrutnät (`--grid-line`)**: `28×28 px` celadongrönt rutnät (`rgba(102, 148, 115, 0.42)`).
- **Tusch & Skrivmaskinsbläck (`--ink`)**: `#292b25` (konstruktionslinjer) och `#3e4138` (skrivmaskinstext).
- **Lysrörsaccenter**:
  - **Dagsljusblå (`#d2e3ea`)**: Horisontella ramlister, sektionshuvuden (`h2`, `.runningHead`, `.eyebrow`) och tabellhuvuden.
  - **Wheeling Peachblow-rosa (`#d86b7c` / `#b5485a`)**: Vertikala inre lysrör, aktiva markeringar, kapitelnummer och primära kortkanter.
  - **Fluorescerande citrongul (`#ede63b`)**: Yttre vertikala ramlister, primära knappar, aktiva filter och interaktiva hovringstillstånd.

## 3. Typografi
- **Skrivmaskinsstil (`--font-mono`)**: `'Courier New', Courier, monospace` används konsekvent för sidtitlar, navigering, sektionslister, koordinatkoder, tabeller, filterknappar och kolofon.
- **Brödtext i långa artiklar (`--font-serif`)**: Klassisk antikva på det synliga rutnätet för hög läsbarhet i grammatikkapitel och bloggessäer.

## 4. Sidtyper & Komponenter
- **Startsida (`app/page.tsx`)**: Fullbreddskomposition med syntaxdiagram (*Meningens konstruktion*), Grammatikregistret, Verbdrillens böjningsmatris, Glosdrillens kortlekar och Språkliga anteckningar.
- **Grammatiköversikt (`app/grammatik/page.module.css`)**: Isblå `runningHead`, lysrörsflikar, kategorikort med citrongul toppkant och prickade kapitelrader.
- **Grammatikkapitel (`app/docs/[...slug]/doc.module.css`, `Sidebar.module.css`, `TableOfContents.module.css`)**: Vänsterregister med prickade linjer och rosa/gul aktiv markering, numrerade `h2`-sektionslister i isblått samt föregående/nästa-kort med gula och rosa lysrörskanter.
- **Blogg & artiklar (`app/blog/blog.module.css`, `app/blog/[slug]/post.module.css`)**: Trekolumnskatalog med alternerande rosa, gula och isblå lysrörskanter; artikelsidor med isblått/rosa koordinathuvud.
- **Verbdrillen & Glosdrillen (`Verbdrillen.module.css`, `Glosdrillen.module.css`)**: Interaktiva arbetsblad direkt på `28×28 px`-rutnätet med rektangulära skrivmaskinsknappar och svarsfält.
- **Lärstig, Framsteg & Repetition (`LearningPath.module.css`, `ProgressDashboard.module.css`, `RepetitionSession.module.css`)**: Steglistor, mätare och repetitionskort i samma tekniska koordinatspråk.
