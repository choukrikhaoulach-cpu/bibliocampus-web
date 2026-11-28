import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { ValidationErrors } from '@angular/forms';

type Fabrique = (details: any) => string;
const MESSAGES: Record<string, Fabrique> = {
  required: () => 'Ce champ est obligatoire.',
  requiredTrue: () => 'Vous devez cocher cette case.',
  minlength: (d) => `Minimum ${d.requiredLength} caractères (actuellement ${d.actualLength}).`,
  maxlength: (d) => `Maximum ${d.requiredLength} caractères.`,
  majuscule: () => 'Le prénom doit commencer par une majuscule.',
  emailFormat: () => 'Adresse email invalide (ex : nom@domaine.ma).',
  email: () => 'Adresse email invalide.',
  emailPris: () => 'Cette adresse est déjà utilisée.',
  telephone: () => 'Numéro invalide (ex : 0612345678 ou +212612345678).',
  confirmation: () => 'Les mots de passe ne correspondent pas.',
  pattern: () => 'Format attendu : .jpg, .png ou .webp.',
};

@Component({
  selector: 'app-erreur-champ',
  template: `
    @if (message(); as m) {
      <p [id]="idMessage()" class="mt-1 text-sm text-red-600" role="alert">{{ m }}</p>
    }`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ErreurChamp {
  readonly erreurs = input<ValidationErrors | null>(null);
  readonly visible = input(false);
  readonly idMessage = input<string>();

  protected readonly message = computed(() => {
    const erreurs = this.erreurs();
    if (!this.visible() || !erreurs) return null;
    const cle = Object.keys(erreurs)[0];
    return (MESSAGES[cle] ?? (() => 'Valeur invalide.'))(erreurs[cle]);
  });
}