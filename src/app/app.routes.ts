import { Routes } from '@angular/router';
import { Accueil } from './pages/accueil/accueil';
import { Introuvable } from './pages/introuvable/introuvable';

export const routes: Routes = [
  { path: '', component: Accueil, title: 'BiblioCampus – Accueil' },
  { path: 'catalogue', title: 'Catalogue – BiblioCampus', loadComponent: () => import('./livres/liste-livres/liste-livres').then((m) => m.ListeLivres) },
  { path: 'catalogue/:id', title: 'Fiche livre – BiblioCampus', loadComponent: () => import('./livres/fiche-livre/fiche-livre').then((m) => m.FicheLivre) },
  { path: 'admin/livres', loadChildren: () => import('./admin/admin.routes').then((m) => m.ADMIN_ROUTES) },
  { path: 'actualites', title: 'Actualités – BiblioCampus', loadComponent: () => import('./pages/actualites/actualites-liste/actualites-liste').then((m) => m.ActualitesListe) },
  { path: 'inscription', title: 'Inscription – BiblioCampus', loadComponent: () => import('./membres/inscription/inscription').then((m) => m.Inscription) },
  { path: 'contact', title: 'Contact – BiblioCampus', loadComponent: () => import('./contact/contact/contact').then((m) => m.Contact) },
  { path: '**', component: Introuvable },
];