import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Jarre } from '@/glyphs/Jarre';
import { dictionnaire } from '@/i18n';
import { LANGUES, NOM_DES_LANGUES, estLangue } from '@/i18n/config';

/** Accueil provisoire : il sera remplacé par l'écran E-01 du cahier des charges. */
export default async function Accueil({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!estLangue(lang)) notFound();
  const t = dictionnaire(lang);

  return (
    <main className="tenture page accueil">
      <nav className="langues" aria-label={t.choixLangue}>
        {LANGUES.map((langue) => (
          <Link
            key={langue}
            href={`/${langue}/`}
            hrefLang={langue}
            aria-current={langue === lang ? 'page' : undefined}
          >
            {NOM_DES_LANGUES[langue]}
          </Link>
        ))}
      </nav>
      <Jarre className="embleme" />
      <h1>{t.titre}</h1>
      <p className="recit sous-titre">{t.sousTitre}</p>
      <p className="accroche">{t.accroche}</p>
      <p className="chantier">{t.chantier}</p>
    </main>
  );
}
