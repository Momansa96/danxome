import { NIVEAUX, NIVEAU_MAX } from '@/engine/niveaux';
import type { Niveau } from '@/engine/types';
import { dictionnaire, remplir } from '@/i18n';
import type { Langue } from '@/i18n/config';

/** Sous ce niveau, l'eau vire au rouge (cahier des charges, section 8). */
export const SEUIL_ALERTE = 25;

interface Proprietes {
  niveaux: Record<Niveau, number>;
  /**
   * Niveaux que le choix en cours fera bouger. Le sens n'est jamais montré : c'est
   * précisément ce que le joueur doit ignorer en tranchant (section 5).
   */
  bougeront?: readonly Niveau[];
  langue: Langue;
}

export function Jarre({ niveaux, bougeront = [], langue }: Proprietes) {
  const t = dictionnaire(langue).jeu;

  return (
    <div className="jarre" role="group" aria-label={t.jarre}>
      {NIVEAUX.map((niveau) => {
        const valeur = niveaux[niveau];
        const nom = t.niveaux[niveau];
        return (
          <div className="jarre-niveau" key={niveau}>
            {bougeront.includes(niveau) ? (
              <span className="jarre-bougera" data-testid="bougera" title={t.bougera} />
            ) : null}
            <div
              className={`jarre-trou${valeur < SEUIL_ALERTE ? ' jarre-trou--alerte' : ''}`}
              role="meter"
              aria-valuemin={0}
              aria-valuemax={NIVEAU_MAX}
              aria-valuenow={valeur}
              aria-label={remplir(t.niveauLu, { niveau: nom, valeur })}
            >
              <span className="jarre-eau" style={{ height: `${valeur}%` }} />
            </div>
            <span className="jarre-nom">{nom}</span>
          </div>
        );
      })}
    </div>
  );
}
