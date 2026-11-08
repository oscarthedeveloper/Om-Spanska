# Startsida & Globalt Ramverk: Layoutprincip

Startsidan (`app/page.tsx` och `app/page.module.css`) samt det globala ramverket (`app/globals.css`, `components/Navbar.module.css`, `components/Footer.tsx`) följer strukturen i Dan Flavins millimeterpapperscertifikat i full webbredd:

1. **Övre isblå ramlist (`Navbar`)**:
   - Horisontellt band i `#d2e3ea` med `1.5px solid #292b25` uppe och nere samt vertikala prickade skärningslinjer (`left: 34px`, `right: 34px`).
2. **Vertikala lysrörsskenor längs hela vybredden (`#innehall::before` / `::after`)**:
   - Vänster och höger ytterkant har `6px` citrongul kant (`#ede63b`), `28px` rutnätskolumn, `1.5px` tuschlinje, `28px` rutnätskolumn och `6px` Wheeling Peachblow-rosa lysrör (`#d86b7c`).
3. **Koordinatfältet på startsidan (`app/page.tsx`)**:
   - **Hero-sektion**: Blyertsnotering `2/3`, koordinatrad `[ koordinat a1–c1 · spansk grammatik på svenska ]`, skrivmaskinstitel `om spanska`, lysrörsknappar (`01`–`04`) samt interaktivt syntaxdiagram (`Yo | hablo | español`).
   - **Sektionsband II & III**: Tvåkolumnsmatris med *II. GRAMMATIKREGISTRET (84 KAPITEL)* och *III. VERBDRILLEN (36 VERB · 6 TEMPUS)*.
   - **Sektionsband IV & V**: Tvåkolumnsmatris med *IV. GLOSDRILLEN (750 ORD · 15 KORTLEKAR)* och *V. SPRÅKLIGA ANTECKNINGAR*.
4. **Nedre isblå ramlist & skrivmaskinskolofon (`components/Footer.tsx`)**:
   - Avslutar varje sida med samma isblå tvärbalk, ett 4-kolumns länkregister och en 6-radig skrivmaskinskolofon på rutnätet med blyertssignatur och blindpräglat sigill.
