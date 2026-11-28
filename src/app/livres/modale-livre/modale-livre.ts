import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Livre } from '../livre.model';

@Component({
  selector: 'app-modale-livre',
  imports: [RouterLink],
  templateUrl: './modale-livre.html',
  host: { '(document:keydown.escape)': 'fermer.emit()' },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ModaleLivre {
  readonly livre = input.required<Livre>();
  readonly fermer = output<void>();
  readonly reserver = output<Livre>();
}