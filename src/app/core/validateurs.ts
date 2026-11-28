import { AbstractControl, AsyncValidatorFn, ValidationErrors, ValidatorFn } from '@angular/forms';
import { Observable, map, of, switchMap, timer } from 'rxjs';

const texte = (c: AbstractControl): string => String(c.value ?? '').trim();

/** Le prénom doit commencer par une majuscule (lettres accentuées comprises). */
export const prenomMajuscule: ValidatorFn = (c) =>
  texte(c) === '' || /^\p{Lu}/u.test(texte(c)) ? null : { majuscule: true };

/** Format attendu : texte@domaine.extension. */
export const emailFormat: ValidatorFn = (c) =>
  texte(c) === '' || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(texte(c)) ? null : { emailFormat: true };

/** Facultatif. Accepte 0612345678, 06 12 34 56 78 ou +212612345678. */
export const telephoneMaroc: ValidatorFn = (c) => {
  const brut = texte(c).replace(/[\s.-]/g, '');
  return brut === '' || /^(\+212|0)[5-7]\d{8}$/.test(brut) ? null : { telephone: true };
};

/** Validateur de GROUPE : compare deux champs frères. */
export const motsDePasseIdentiques: ValidatorFn = (groupe: AbstractControl): ValidationErrors | null => {
  const mdp = groupe.get('motDePasse')?.value;
  const confirmation = groupe.get('confirmation')?.value;
  return mdp === confirmation ? null : { confirmation: true };
};

/** Validateur ASYNCHRONE : interroge l'API (remplace l'appel AJAX sur `blur`). */
export function emailDisponible(api: { emailExiste(email: string): Observable<boolean> }): AsyncValidatorFn {
  return (c) => {
    if (texte(c) === '') return of(null);
    return timer(400).pipe(
      switchMap(() => api.emailExiste(texte(c))),
      map((existe) => (existe ? { emailPris: true } : null)),
    );
  };
}