import { ChangeDetectionStrategy, Component, input } from '@angular/core';

@Component({
  selector: 'app-carte-stat',
  template: `
    <div class="rounded-lg border-t-4 border-brand-500 p-6 text-center shadow-sm">
      <p class="text-3xl font-bold text-brand-900 dark:text-slate-100 md:text-4xl">{{ valeur() }}</p>
      <p class="mt-2 text-sm text-slate-500">{{ libelle() }}</p>
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CarteStat {
  readonly valeur = input.required<string>();
  readonly libelle = input.required<string>();
}