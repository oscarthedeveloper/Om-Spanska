import type {Metadata} from 'next';
import ContactForm from '@/components/ContactForm';
import styles from './kontakt.module.css';

export const metadata: Metadata = {
  title: 'Kontakt & rättelser',
  description: 'Hör av dig till Om Spanska med frågor, förslag eller rättelser. Alla förslag och rapporter granskas noggrant.',
  alternates: {canonical: '/kontakt'},
};

export default function KontaktPage() {
  return (
    <main className={styles.page}>
      <p className="eyebrow">Kontakt & kvalitet</p>
      <h1 className={styles.title}>Hör av dig eller föreslå en rättelse</h1>
      <p className={styles.lead}>
        Om Spanska är ett pedagogiskt uppslagsverk och övningsverktyg i spansk grammatik för elever och studenter.
        Innehållet följer spanska språkakademins normer (Real Academia Española, RAE) och uppdateras löpande.
        Har du en fråga, ett förslag på ett avsnitt som saknas, eller har du hittat ett fel eller en oklarhet — skriv det här nedan så granskas det.
      </p>
      <ContactForm />
    </main>
  );
}
