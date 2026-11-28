import { Injectable, effect, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class ThemeService {
  private readonly cle = 'bibliocampus-theme';
  readonly sombre = signal(this.lirePreference());

  constructor() {
    effect(() => {
      const valeur = this.sombre();
      document.documentElement.classList.toggle('dark', valeur);
      localStorage.setItem(this.cle, valeur ? 'dark' : 'light');
    });
  }

  basculer(): void {
    this.sombre.update((v) => !v);
  }

  private lirePreference(): boolean {
    const stocke = localStorage.getItem(this.cle);
    if (stocke) return stocke === 'dark';
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  }
}