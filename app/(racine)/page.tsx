'use client';

import Link from 'next/link';
import { useEffect } from 'react';
import { LANGUES, NOM_DES_LANGUES, choisirLangue } from '@/i18n/config';

/**
 * La racine « / » ne contient rien : elle envoie vers /fr/ ou /en/ selon la langue
 * du navigateur. Un export statique n'a pas de serveur, donc le choix se fait ici,
 * côté client. Les deux liens restent visibles si le script ne tourne pas.
 */
export default function Racine() {
  useEffect(() => {
    const langue = choisirLangue(navigator.languages ?? [navigator.language]);
    window.location.replace(`/${langue}/`);
  }, []);

  return (
    <main className="tenture page">
      <nav className="langues" aria-label="Langue / Language">
        {LANGUES.map((langue) => (
          <Link key={langue} href={`/${langue}/`} hrefLang={langue}>
            {NOM_DES_LANGUES[langue]}
          </Link>
        ))}
      </nav>
    </main>
  );
}
