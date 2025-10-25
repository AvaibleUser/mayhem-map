import { Routes } from '@angular/router';

const pages: Routes = [
  {
    path: '',
    loadComponent: () => import('./pages/disasters/disasters').then((m) => m.Disasters),
  },
];

export const routes: Routes = [
  {
    path: '',
    redirectTo: '',
    pathMatch: 'prefix',
  },
  {
    path: '',
    children: pages,
  },
  {
    path: '**',
    redirectTo: '',
    pathMatch: 'full',
  },
];
