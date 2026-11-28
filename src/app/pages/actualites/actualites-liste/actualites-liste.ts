import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { rxResource } from '@angular/core/rxjs-interop';
import { ActualitesService } from '../../../actualites/actualites.service';

@Component({
  selector: 'app-actualites-liste',
  templateUrl: './actualites-liste.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ActualitesListe {
  private readonly service = inject(ActualitesService);
  protected readonly ressource = rxResource({ stream: () => this.service.lister() });
}