import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { Livre } from '../livre.model';

@Component({
  selector: 'app-carte-livre',
  templateUrl: './carte-livre.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CarteLivre {
  readonly livre = input.required<Livre>();
  readonly details = output<Livre>();
  readonly reserver = output<Livre>();
}