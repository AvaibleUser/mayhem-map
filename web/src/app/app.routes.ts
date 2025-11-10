import { Routes } from '@angular/router';
import { Earth, Siren, TriangleAlert } from 'lucide-angular';

const data = {
  baseUrl: '/disasters',
  sidebarItems: [
    { name: 'Desastres', icon: TriangleAlert, path: '/disasters' },
    { name: 'Mapa', icon: Earth, path: '/locations' },
    { name: 'Reportar', icon: Siren, path: '/report', roles: ['ADMIN', 'JOURNALIST'] },
  ],
};

const modules: Routes = [
  { data, path: '', loadChildren: () => import('@/report/report.routes').then((m) => m.routes) },
  { path: 'visitor', redirectTo: '/disasters', pathMatch: 'full' },
];

export const routes: Routes = [
  {
    path: 'auth',
    loadChildren: () => import('./domains/auth/auth.routes').then((m) => m.routes),
  },
  {
    path: '',
    data: { title: 'Mayhem Map' },
    children: modules,
    loadComponent: () => import('@shared/layout/base/base').then((m) => m.Base),
  },
  { path: '**', redirectTo: 'auth', pathMatch: 'full' },
];
