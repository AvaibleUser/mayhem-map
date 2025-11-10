import { Routes } from '@angular/router';

const pages: Routes = [
  {
    path: 'disasters/:disasterId/events',
    loadComponent: () => import('./pages/event/event').then((m) => m.Event),
  },
  {
    path: 'report/:disasterId/events',
    loadComponent: () => import('./pages/add/add').then((m) => m.Add),
  },
  {
    path: 'report/:disasterId/events/:id',
    loadComponent: () => import('./pages/add/add').then((m) => m.Add),
  },
  {
    path: 'report/:disasterId/events/:id/evidence',
    loadComponent: () => import('./pages/demonstrate/demonstrate').then((m) => m.Demonstrate),
  },
];
export const followUpPages = [...pages];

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
