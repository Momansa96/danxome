import Link from 'next/link';
import { notFound } from 'next/navigation';
import { EffacerMaPartie } from '@/components/EffacerMaPartie';
import { dictionnaire } from '@/i18n';
import { estLangue } from '@/i18n/config';

/**
 * Les réglages, E-13 du cahier des charges.
 *
 * Réduits pour l'instant à l'effacement de la partie, qui appartient à la sauvegarde.
 * La langue et le son s'y ajouteront avec le lot du tour complet.
 */
export default async function Reglages({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!estLangue(lang)) notFound();
  const t = dictionnaire(lang).reglages;

  return (
    <main className="mur page reglages">
      <h1>{t.titre}</h1>
      <EffacerMaPartie langue={lang} />
      <Link href={`/${lang}/`} className="retour" data-testid="retour">
        {t.retour}
      </Link>
    </main>
  );
}
