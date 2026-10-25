import type {Metadata} from 'next';
import {Suspense} from 'react';
import Glosdrillen from '@/components/drills/Glosdrillen';

export const metadata: Metadata = {
  title: 'Glosdrillen – öva spanska glosor online',
  description:
    'Öva spanska glosor i 15 tematiska kortlekar från nybörjare till avancerad nivå. 750 ord, flashcards, gratis och utan konto.',
  alternates: {canonical: '/glosdrillen'},
};

export default function GlosdrillenPage() {
  return (
    <main>
      <Suspense fallback={null}>
        <Glosdrillen />
      </Suspense>
    </main>
  );
}
