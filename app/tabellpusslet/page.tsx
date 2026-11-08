import type { Metadata } from 'next';
import TablePuzzle from './TablePuzzle';

export const metadata: Metadata = {
  title: 'Tabellpusslet — artiklar, pronomen och adjektiv på spanska',
  description:
    'Fyll tomma spanska böjningstabeller genom att skriva eller placera pusselbitar. Träna artiklar, personliga pronomen, se lo-kombinationer, demonstrativa, possessiva och adjektiv.',
  alternates: { canonical: '/tabellpusslet' },
};

export default function Page() {
  return <TablePuzzle />;
}
