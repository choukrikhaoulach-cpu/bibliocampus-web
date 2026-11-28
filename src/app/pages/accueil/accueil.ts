import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Carrousel } from './carrousel/carrousel';
import { CarteStat } from '../../shared/carte-stat/carte-stat';
import { ToastService } from '../../core/toast.service';

@Component({
  selector: 'app-accueil',
  imports: [RouterLink, Carrousel, CarteStat],
  templateUrl: './accueil.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Accueil {
  private readonly toast = inject(ToastService);

  protected readonly stats = [
    { valeur: '12 500', libelle: 'Ouvrages disponibles' },
    { valeur: '3 200', libelle: 'Membres inscrits' },
    { valeur: '450', libelle: 'Nouvelles acquisitions' },
    { valeur: '7j/7', libelle: 'Accès en ligne' },
    { valeur: '24/24', libelle: 'Support en ligne' },
  ];

  protected testerToast(): void {
    this.toast.succes('Test');
  }
}