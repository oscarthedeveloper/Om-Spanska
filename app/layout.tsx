import type {Metadata} from 'next';
import SiteScripts from '@/components/SiteScripts';

import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ThemeSync from '@/components/theme/ThemeSync';
import {SITE_URL} from '@/lib/site';
import './globals.css';
import '@/components/study/reader.css';
import '@/components/theme/theme.css';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'Om Spanska — spansk grammatik på svenska',
    template: '%s · Om Spanska',
  },
  description:
    'En gratis digital spansk grammatika för svenska elever: grammatiska genomgångar, interaktiva exempel, 750 glosor och två drillverktyg.',
  keywords: [
    'spansk grammatik', 'spanska', 'grammatika', 'konjunktiv', 'preteritum',
    'verbböjning', 'glosor', 'svenska',
  ],
  authors: [{name: 'Om Spanska'}],
  alternates: {canonical: '/'},
  openGraph: {
    type: 'website',
    locale: 'sv_SE',
    siteName: 'Om Spanska',
    images: ['/img/social-card.png'],
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/img/social-card.png'],
  },
  icons: {icon: {url: '/img/ohrn.svg', type: 'image/svg+xml'}},
};

const websiteSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: 'Om Spanska',
  url: SITE_URL,
  inLanguage: 'sv',
  description:
    'En gratis digital spansk grammatika för svenska elever: grammatiska genomgångar, interaktiva exempel, 750 glosor och två drillverktyg.',
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html
      lang="sv"
      data-grammar-mode="lattsam"
      data-theme="light"
      suppressHydrationWarning>
      <head>
        <link rel="preload" href="/fonts/ibm-plex-sans/roman.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{__html: JSON.stringify(websiteSchema)}}
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var m=localStorage.getItem('omspanska_grammar_mode');if(m==='rigoros'){document.documentElement.setAttribute('data-grammar-mode','rigoros');}}catch(e){}try{document.documentElement.setAttribute('data-theme',localStorage.getItem('omspanska_theme')==='dark'?'dark':'light');}catch(e){}})();`,
          }}
        />
      </head>
      <body>
        <ThemeSync />
        <a href="#innehall" className="skipLink">Hoppa till innehållet</a>
        <Navbar />
        <div id="innehall">{children}</div>
        <Footer />
        <SiteScripts />
      </body>
    </html>
  );
}
