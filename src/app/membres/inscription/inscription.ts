import { HttpErrorResponse } from '@angular/common/http';
import { ChangeDetectionStrategy, Component, ElementRef, computed, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { AbstractControl, NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ToastService } from '../../core/toast.service';
import { emailDisponible, emailFormat, motsDePasseIdentiques, prenomMajuscule, telephoneMaroc } from '../../core/validateurs';
import { ErreurChamp } from '../../shared/erreur-champ/erreur-champ';
import { MembresService } from '../membres.service';

@Component({
  selector: 'app-inscription',
  imports: [ReactiveFormsModule, ErreurChamp],
  templateUrl: './inscription.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Inscription {
  private readonly fb = inject(NonNullableFormBuilder);
  private readonly service = inject(MembresService);
  private readonly toast = inject(ToastService);
  private readonly hote = inject<ElementRef<HTMLElement>>(ElementRef);

  protected readonly form = this.fb.group(
    {
      nom: ['', [Validators.required, Validators.minLength(2)]],
      prenom: ['', [Validators.required, Validators.minLength(2), prenomMajuscule]],
      email: ['', { validators: [Validators.required, emailFormat], asyncValidators: [emailDisponible(this.service)], updateOn: 'blur' }],
      telephone: ['', [telephoneMaroc]],
      type: ['', [Validators.required]],
      motDePasse: ['', [Validators.required, Validators.minLength(8)]],
      confirmation: ['', [Validators.required]],
      cgu: [false, [Validators.requiredTrue]],
    },
    { validators: [motsDePasseIdentiques] },
  );

  protected readonly envoi = signal(false);
  protected readonly statut = toSignal(this.form.statusChanges, { initialValue: this.form.status });
  protected readonly mdpVisible = signal(false);

  private readonly mdp = toSignal(this.form.controls.motDePasse.valueChanges, { initialValue: '' });
  protected readonly force = computed(() => {
    const v = this.mdp();
    const score = [v.length >= 8, /[A-Z]/.test(v), /[0-9]/.test(v), /[^A-Za-z0-9]/.test(v)].filter(Boolean).length;
    const niveaux = [
      { libelle: '', couleur: 'bg-slate-200' }, { libelle: 'Faible', couleur: 'bg-red-500' },
      { libelle: 'Moyen', couleur: 'bg-amber-400' }, { libelle: 'Fort', couleur: 'bg-sky-500' },
      { libelle: 'Très fort', couleur: 'bg-green-500' },
    ];
    return { score: v ? score : 0, ...niveaux[v ? score : 0] };
  });

  protected bordure(c: AbstractControl): string {
    if (c.pending) return 'border-amber-400';
    if (!(c.touched || c.dirty)) return 'border-slate-300';
    return c.invalid ? 'border-red-500' : 'border-green-600';
  }
  protected visible(c: AbstractControl): boolean { return c.touched || c.dirty; }

  protected soumettre(): void {
    if (this.form.invalid || this.form.pending) {
      this.form.markAllAsTouched();
      this.hote.nativeElement.querySelector('input.ng-invalid, select.ng-invalid')
        ?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      return;
    }
    const { confirmation, ...donnees } = this.form.getRawValue();
    this.envoi.set(true);
    this.service.inscrire(donnees).subscribe({
      next: (r) => { this.toast.succes(r.message); this.form.reset(); this.envoi.set(false); },
      error: (e: HttpErrorResponse) => {
        this.envoi.set(false);
        if (e.status === 409) this.form.controls.email.setErrors({ emailPris: true });
        else this.toast.erreur('Le serveur est indisponible, réessayez plus tard.');
      },
    });
  }
}