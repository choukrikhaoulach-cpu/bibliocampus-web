import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { ThemeService } from '../../core/theme.service';

@Component({
  selector: 'app-entete',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './entete.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Entete {
  protected readonly theme = inject(ThemeService);
  protected readonly menuOuvert = signal(false);
  protected readonly liens = [
    { chemin: '/', libelle: 'Accueil' },
    { chemin: '/catalogue', libelle: 'Catalogue' },
    { chemin: '/actualites', libelle: 'Actualités' },
    { chemin: '/inscription', libelle: 'Inscription' },
    { chemin: '/contact', libelle: 'Contact' },
    { chemin: '/admin/livres', libelle: 'Administration' },
  ];
  protected basculerMenu(): void { this.menuOuvert.update((o) => !o); }
}