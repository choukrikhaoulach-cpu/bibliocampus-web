import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-introuvable',
  imports: [RouterLink],
  template: `
    <section class="mx-auto max-w-xl px-4 py-20 text-center">
      <h1 class="text-6xl font-bold text-brand-900">404</h1>
      <p class="mt-4 text-lg text-slate-500">Cette page n'existe pas.</p>
      <a routerLink="/" class="mt-8 inline-block rounded-full bg-brand-500 px-6 py-3 font-bold text-white hover:bg-brand-900">Retour à l'accueil</a>
    </section>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Introuvable {}