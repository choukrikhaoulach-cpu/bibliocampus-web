import { describe, expect, it } from 'vitest';

// On teste la logique de filtrage isolée (le computed du composant).
const filtrer = (tous: any[], terme: string) => {
  const t = terme.trim().toLowerCase();
  if (t.length < 2) return tous;
  return tous.filter((l) => `${l.titre} ${l.auteur}`.toLowerCase().includes(t));
};

describe('filtre recherche catalogue', () => {
  const livres = [
    { id: 1, titre: 'Dune', auteur: 'Frank Herbert' },
    { id: 2, titre: '1984', auteur: 'George Orwell' },
  ];
  it('retourne tout si terme < 2 caractères', () => {
    expect(filtrer(livres, 'd')).toHaveLength(2);
  });
  it('filtre par titre', () => {
    expect(filtrer(livres, 'dune')).toHaveLength(1);
  });
  it('filtre par auteur', () => {
    expect(filtrer(livres, 'orwell')[0].titre).toBe('1984');
  });
  it('retourne [] si aucun résultat', () => {
    expect(filtrer(livres, 'zzz')).toHaveLength(0);
  });
});