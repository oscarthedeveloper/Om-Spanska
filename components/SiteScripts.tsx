'use client';

import Script from 'next/script';
import {usePathname} from 'next/navigation';

export default function SiteScripts() {
  const pathname = usePathname();
  if (pathname.startsWith('/las/')) return null;
  return <Script id="adsense" async strategy="afterInteractive" crossOrigin="anonymous"
    src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-3972947789744940" />;
}
