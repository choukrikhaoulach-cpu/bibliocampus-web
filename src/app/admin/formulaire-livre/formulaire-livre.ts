import { ChangeDetectionStrategy, Component, effect, inject, input } from '@angular/core';
import { rxResource } from '@angular/core/rxjs-interop';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { ToastService } from '../../core/toast.service';
import { ErreurChamp } from '../../shared/erreur-champ/erreur-champ';
import { LivresService } from '../../livres/livres.service';

@Component({
  selector: 'app-formulaire-livre',
  imports: [ReactiveFormsModule, RouterLink, ErreurChamp],
  templateUrl: './formulaire-livre.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FormulaireLivre {
  private readonly service = inject(LivresService);
  private readonly router = inject(Router);
  private readonly toast = inject(ToastService);
  private readonly fb = inject(NonNullableFormBuilder);

  readonly id = input<string>();

  protected readonly form = this.fb.group({
    titre: ['', [Validators.required, Validators.minLength(2)]],
    auteur: ['', [Validators.required, Validators.minLength(2)]],
    genre: ['Roman', [Validators.required]],
    image: ['livre1.jpg', [Validators.required, Validators.pattern(/\.(jpg|png|webp)$/i)]],
    dispo: [true],
  });

  private readonly existant = rxResource({
    params: () => (this.id() ? { id: Number(this.id()) } : undefined),
    stream: ({ params }) => this.service.obtenir(params.id),
  });

  constructor() {
    effect(() => {
      const livre = this.existant.value();
      if (!livre) return;
      this.form.patchValue({
        titre: livre.titre, auteur: livre.auteur,
        genre: livre.genre, image: livre.image, dispo: livre.dispo,
      });
    });
  }

  protected enregistrer(): void {
    if (this.form.invalid) { this.form.markAllAsTouched(); return; }
    const donnees = this.form.getRawValue();
    const requete = this.id()
      ? this.service.modifier(Number(this.id()), donnees)
      : this.service.creer(donnees);
    requete.subscribe({
      next: () => { this.toast.succes('Livre enregistré.'); this.router.navigateByUrl('/admin/livres'); },
      error: () => this.toast.erreur('Échec de l’enregistrement.'),
    });
  }
}