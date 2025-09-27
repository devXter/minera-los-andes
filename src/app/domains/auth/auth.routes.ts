import { Routes } from '@angular/router';

export const authRoutes: Routes = [
  {
    path: 'login',
    loadComponent: () => import('./pages/login/login').then(m => m.Login),
    title: 'Iniciar Sesión - Minera Los Andes'
  },
  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full'
  }
];
