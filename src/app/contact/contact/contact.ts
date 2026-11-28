import { ChangeDetectionStrategy, Component, DestroyRef, computed, effect, inject, signal } from '@angular/core';
import { takeUntilDestroyed, toSignal } from '@angular/core/rxjs-interop';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { debounceTime } from 'rxjs';
import { ToastService } from '../../core/toast.service';
import { emailFormat } from '../../core/validateurs';
import { ErreurChamp } from '../../shared/erreur-champ/erreur-champ';
import { ContactService } from '../contact.service';

const MAX = 500;
const CLE = 'biblio-contact-brouillon';

@Component({
  selector: 'app-contact',
  imports: [ReactiveFormsModule, ErreurChamp],
  templateUrl: './contact.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Contact {
  private readonly fb = inject(NonNullableFormBuilder);
  private readonly api = inject(ContactService);
  private readonly toast = inject(ToastService);
  private readonly destroyRef = inject(DestroyRef);

  protected readonly max = MAX;
  protected readonly envoi = signal(false);
  protected readonly form = this.fb.group({
    nom: ['', [Validators.required, Validators.minLength(2)]],
    email: ['', [Validators.required, emailFormat]],
    sujet: ['', [Validators.required]],
    message: ['', [Validators.required, Validators.minLength(10), Validators.maxLength(MAX)]],
  });

  private readonly texte = toSignal(this.form.controls.message.valueChanges, { initialValue: '' });
  protected readonly restants = computed(() => MAX - this.texte().length);

  constructor() {
    // Restaure le brouillon au chargement
    const brut = sessionStorage.getItem(CLE);
    if (brut) {
      try { this.form.patchValue(JSON.parse(brut)); } catch { /* ignore */ }
    }

    // Sauvegarde avec debounce 500 ms
    this.form.valueChanges.pipe(
      debounceTime(500),
      takeUntilDestroyed(this.destroyRef),
    ).subscribe((valeur) => {
      sessionStorage.setItem(CLE, JSON.stringify(valeur));
    });
  }

  protected envoyer(): void {
    if (this.form.invalid) { this.form.markAllAsTouched(); return; }
    this.envoi.set(true);
    this.api.envoyer(this.form.getRawValue()).subscribe({
      next: (r) => { this.toast.succes(r.message); this.form.reset(); sessionStorage.removeItem(CLE); this.envoi.set(false); },
      error: () => { this.toast.erreur('Envoi impossible pour le moment.'); this.envoi.set(false); },
    });
  }
}