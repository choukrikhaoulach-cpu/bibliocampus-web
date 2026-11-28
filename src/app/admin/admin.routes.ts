import { Routes } from '@angular/router';
import { AdminLivres } from './admin-livres/admin-livres';
import { FormulaireLivre } from './formulaire-livre/formulaire-livre';

export const ADMIN_ROUTES: Routes = [
  { path: '', component: AdminLivres, title: 'Administration – Livres' },
  { path: 'nouveau', component: FormulaireLivre, title: 'Nouveau livre' },
  { path: ':id/modifier', component: FormulaireLivre, title: 'Modifier un livre' },
];