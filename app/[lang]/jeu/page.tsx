import { notFound } from 'next/navigation';
import { EcranDeJeu } from '@/components/EcranDeJeu';
import { NOM_DE_DEMONSTRATION, regneDeDemonstration } from '@/content/demonstration';
import { estLangue } from '@/i18n/config';

/**
 * L'écran de jeu, branché sur le règne de démonstration.
 *
 * La graine est fixe : un export statique doit rendre le même HTML à chaque build, et
 * la partie doit être la même avant et après hydratation. La graine viendra du joueur
 * quand la dynastie (E-02) saura en tirer une et la ranger dans la sauvegarde.
 */
const GRAINE = 1312;

export default async function Jeu({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!estLangue(lang)) notFound();

  return (
    <EcranDeJeu
      regne={regneDeDemonstration(lang)}
      nom={NOM_DE_DEMONSTRATION}
      langue={lang}
      graine={GRAINE}
    />
  );
}
