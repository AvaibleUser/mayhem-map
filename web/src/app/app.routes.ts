import { Routes } from '@angular/router';

const modules: Routes = [
  {
    path: '',
    loadChildren: () => import('@/report/report.routes').then((m) => m.routes),
  },
  {
    path: 'visitor',
    redirectTo: '',
    pathMatch: 'full',
  },
];

export const routes: Routes = [
  {
    path: '',
    data: { title: 'Mayhem Map' },
    children: modules,
    loadComponent: () => import('@shared/layout/base/base').then((m) => m.Base),
  },
  {
    path: '**',
    redirectTo: 'auth',
    pathMatch: 'full',
  },
];
