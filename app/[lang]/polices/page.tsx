import { notFound } from 'next/navigation';
import { dictionnaire } from '@/i18n';
import { estLangue } from '@/i18n/config';

/**
 * Test d'acceptation des polices (cahier des charges, section 8) : les mots fon
 * doivent s'afficher avec leurs accents bien posés, sur Android et sur iPhone.
 * Page de travail, à retirer avant la sortie.
 */
export default async function Polices({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!estLangue(lang)) notFound();
  const t = dictionnaire(lang).polices;

  return (
    <main className="mur page">
      <h1>{t.titre}</h1>
      <p className="accroche">{t.intro}</p>

      <section className="essai">
        <h2>{t.interface}</h2>
        <p className="mots" lang="fon">
          Danxomɛ̀ Axɔ́sú
        </p>
        <p className="phrase">{t.phrase}</p>
      </section>

      <section className="essai recit">
        <h2>{t.recit}</h2>
        <p className="mots" lang="fon">
          Danxomɛ̀ Axɔ́sú
        </p>
        <p className="phrase">{t.phrase}</p>
      </section>

      <p className="chantier">{t.consigne}</p>
    </main>
  );
}
