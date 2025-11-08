import { collaborativePages } from '@/collaborative/collaborative.routes';
import { followUpPages } from '@/follow-up/follow-up.routes';
import { Routes } from '@angular/router';

const pages: Routes = [
  {
    path: 'disasters',
    loadComponent: () => import('./pages/disasters/disasters').then((m) => m.Disasters),
  },
  {
    path: 'locations',
    loadComponent: () => import('./pages/global/global').then((m) => m.Global),
  },
  {
    path: 'disasters/:id',
    loadComponent: () => import('./pages/detailed/detailed').then((m) => m.Detailed),
  },
  {
    path: 'report',
    loadComponent: () => import('./pages/add/add').then((m) => m.Add),
  },
  {
    path: 'report/:id',
    loadComponent: () => import('./pages/add/add').then((m) => m.Add),
  },
  {
    path: 'report/:id/location',
    loadComponent: () => import('./pages/geolocate/geolocate').then((m) => m.Geolocate),
  },
  {
    path: 'report/:id/evidence',
    loadComponent: () => import('./pages/demonstrate/demonstrate').then((m) => m.Demonstrate),
  },
  {
    path: 'report/:id/victims',
    loadComponent: () => import('./pages/victims/victims').then((m) => m.Victims),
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
    children: pages.concat(followUpPages).concat(collaborativePages),
  },
  {
    path: '**',
    redirectTo: '',
    pathMatch: 'full',
  },
];
