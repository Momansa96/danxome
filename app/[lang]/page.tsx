import Link from 'next/link';
import { notFound } from 'next/navigation';
import { classesDeBouton } from '@/components/Bouton';
import { Jarre } from '@/glyphs/Jarre';
import { dictionnaire } from '@/i18n';
import { LANGUES, NOM_DES_LANGUES, estLangue } from '@/i18n/config';

/**
 * Accueil provisoire, en attendant l'écran E-01 complet du cahier des charges.
 *
 * Il tient déjà les deux rôles que la section 6 lui donne : lancer la partie et choisir la
 * langue. Le premier manquait, et le jeu restait injoignable autrement qu'en tapant son
 * adresse — la dynastie (E-02) viendra s'intercaler ici, pas remplacer ce lien.
 */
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
      <nav className="accueil-actions">
        <Link
          href={`/${lang}/jeu/`}
          className={classesDeBouton('principal')}
          data-testid="commencer"
        >
          {t.accueil.commencer}
        </Link>
        <Link
          href={`/${lang}/reglages/`}
          className={classesDeBouton('contour')}
          data-testid="reglages"
        >
          {t.accueil.reglages}
        </Link>
      </nav>
      <p className="chantier">{t.chantier}</p>
    </main>
  );
}
