import { Routes } from '@angular/router';

const pages: Routes = [
  {
    path: 'disasters/:disasterId/alerts',
    loadComponent: () => import('./pages/alert/alert').then((m) => m.Alert),
  },
  {
    path: 'report/:disasterId/alerts',
    loadComponent: () => import('./pages/add/add').then((m) => m.Add),
  },
  {
    path: 'report/:disasterId/alerts/:id',
    loadComponent: () => import('./pages/add/add').then((m) => m.Add),
  },
];
export const collaborativePages = [...pages];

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
