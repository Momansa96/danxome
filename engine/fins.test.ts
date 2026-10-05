import { describe, expect, it } from 'vitest';
import { finDeRegne } from './fins';
import { niveauxDeDepart } from './niveaux';

describe('finDeRegne', () => {
  it('ne finit rien tant que les niveaux tiennent et que des saisons restent', () => {
    expect(finDeRegne(niveauxDeDepart(), 14, 36)).toBeNull();
  });

  it('brise le règne quand un niveau tombe à 0, en nommant le niveau', () => {
    const niveaux = { ...niveauxDeDepart(), tresor: 0 };
    expect(finDeRegne(niveaux, 14, 36)).toEqual({ fin: 'brise', niveau: 'tresor' });
  });

  it('déborde le règne quand un niveau atteint 100, en nommant le niveau', () => {
    const niveaux = { ...niveauxDeDepart(), armee: 100 };
    expect(finDeRegne(niveaux, 14, 36)).toEqual({ fin: 'deborde', niveau: 'armee' });
  });

  it('accomplit le règne quand toutes les saisons sont jouées', () => {
    expect(finDeRegne(niveauxDeDepart(), 36, 36)).toEqual({ fin: 'accompli' });
  });

  /**
   * Le cas qui décide du bas-relief : la dernière carte vide le Trésor. Les deux
   * conditions sont vraies en même temps, et elles ne donnent pas la même composition
   * (section 5 du cahier). Le niveau tombé l'emporte, parce que c'est lui qui raconte
   * la fin du règne — un règne accompli de justesse n'est pas un règne brisé.
   */
  it('préfère la fin brisée à la fin accomplie quand les deux tombent ensemble', () => {
    const niveaux = { ...niveauxDeDepart(), tresor: 0 };
    expect(finDeRegne(niveaux, 36, 36)).toEqual({ fin: 'brise', niveau: 'tresor' });
  });

  it('prend le premier niveau dans l ordre de la jarre quand deux tombent ensemble', () => {
    const niveaux = { ...niveauxDeDepart(), greniers: 0, cour: 0 };
    expect(finDeRegne(niveaux, 14, 36)).toEqual({ fin: 'brise', niveau: 'greniers' });
  });
});
