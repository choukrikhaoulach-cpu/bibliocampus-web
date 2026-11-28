import { ChangeDetectionStrategy, Component, computed, inject, input, signal } from '@angular/core';
import { rxResource } from '@angular/core/rxjs-interop';
import { RouterLink } from '@angular/router';
import { ToastService } from '../../core/toast.service';
import { Livre } from '../livre.model';
import { LivresService } from '../livres.service';
import { CarteLivre } from '../carte-livre/carte-livre';
import { ModaleLivre } from '../modale-livre/modale-livre';

const TAILLE_PAGE = 8;

@Component({
  selector: 'app-liste-livres',
  imports: [RouterLink, CarteLivre, ModaleLivre],
  templateUrl: './liste-livres.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ListeLivres {
  private readonly service = inject(LivresService);
  private readonly toast = inject(ToastService);

  readonly genre = input<string>();
  readonly page = input<string>();
  protected readonly genres = ['Roman', 'Dystopie', 'SF', 'Fantasy', 'Aventure'];
  protected readonly recherche = signal('');
  protected readonly tri = signal<'titre' | 'auteur'>('titre');
  protected readonly selection = signal<Livre | null>(null);

  protected readonly ressource = rxResource({
    params: () => ({ genre: this.genre() }),
    stream: ({ params }) => this.service.lister(params.genre),
  });

  protected readonly livresFiltres = computed(() => {
    let tous = this.ressource.value() ?? [];
    const terme = this.recherche().trim().toLowerCase();
    if (terme.length >= 2) {
      tous = tous.filter((l) => `${l.titre} ${l.auteur}`.toLowerCase().includes(terme));
    }
    const cle = this.tri();
    return [...tous].sort((a, b) => a[cle].localeCompare(b[cle]));
  });

  protected readonly pageCourante = computed(() => Math.max(1, Number(this.page()) || 1));
  protected readonly totalPages = computed(() => Math.max(1, Math.ceil(this.livresFiltres().length / TAILLE_PAGE)));
  protected readonly livresPage = computed(() => {
    const debut = (this.pageCourante() - 1) * TAILLE_PAGE;
    return this.livresFiltres().slice(debut, debut + TAILLE_PAGE);
  });

  protected reserver(livre: Livre): void {
    this.selection.set(null);
    this.toast.succes(`« ${livre.titre} » a été réservé.`);
  }
}