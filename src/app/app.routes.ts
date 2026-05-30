import { Routes } from '@angular/router';
import { authGuardGuard } from './auth/auth.guard-guard';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./pages/home/home').then((m) => m.Home),
  },
  {
    path: 'product/:id',
    loadComponent: () => import('./pages/details/details').then((m) => m.Details),
    canActivate: [authGuardGuard],
  },
  {
    path: 'cart',
    loadComponent: () => import('./pages/cart/cart').then((m) => m.Cart),
    canActivate: [authGuardGuard],
  },
  {
    path: 'log-in',
    loadComponent: () => import('./auth/login/login').then((m) => m.Login),
  },
  { path: 'register', loadComponent: () => import('./auth/signup/signup').then((m) => m.Signup) },
];
