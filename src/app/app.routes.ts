import { Routes } from '@angular/router';
import { AuthForm } from './auth-form/auth-form';
import { authGuard } from './guards/auth.guard';
import { noAuthGuard } from './guards/no-auth.guard';
import { Dashboard } from './dashboard/dashboard';

export const routes: Routes = [
  {
    path: 'auth',
    component: AuthForm,
    canActivate: [noAuthGuard],
  },
  {
    path: 'dashboard',
    component: Dashboard,
    canActivate: [authGuard],
  },
  {
    path: '',
    redirectTo: '/dashboard',
    pathMatch: 'full',
  },
];
