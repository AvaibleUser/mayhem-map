import { Routes } from '@angular/router';

const pages: Routes = [
  {
    path: 'disasters',
    loadComponent: () => import('./pages/disasters/disasters').then((m) => m.Disasters),
  },
  {
    path: 'disasters/:id',
    loadComponent: () => import('./pages/detailed/detailed').then((m) => m.Detailed),
  },
  {
    path: 'report',
    loadComponent: () => import('./pages/add/add').then((m) => m.Add),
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
