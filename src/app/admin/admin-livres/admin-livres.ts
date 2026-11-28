import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { rxResource } from '@angular/core/rxjs-interop';
import { RouterLink } from '@angular/router';
import { ToastService } from '../../core/toast.service';
import { Livre } from '../../livres/livre.model';
import { LivresService } from '../../livres/livres.service';

@Component({
  selector: 'app-admin-livres',
  imports: [RouterLink],
  templateUrl: './admin-livres.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AdminLivres {
  private readonly service = inject(LivresService);
  private readonly toast = inject(ToastService);
  protected readonly ressource = rxResource({ stream: () => this.service.lister() });

  protected supprimer(livre: Livre): void {
    if (!confirm(`Supprimer « ${livre.titre} » ?`)) return;
    this.service.supprimer(livre.id).subscribe({
      next: () => { this.toast.succes('Livre supprimé.'); this.ressource.reload(); },
      error: () => this.toast.erreur('La suppression a échoué.'),
    });
  }
}