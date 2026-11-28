import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { rxResource } from '@angular/core/rxjs-interop';
import { RouterLink } from '@angular/router';
import { LivresService } from '../livres.service';

@Component({
  selector: 'app-fiche-livre',
  imports: [RouterLink],
  templateUrl: './fiche-livre.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FicheLivre {
  private readonly service = inject(LivresService);
  readonly id = input.required<string>();
  protected readonly ressource = rxResource({
    params: () => ({ id: Number(this.id()) }),
    stream: ({ params }) => this.service.obtenir(params.id),
  });
  protected readonly livre = computed(() => this.ressource.value());
}