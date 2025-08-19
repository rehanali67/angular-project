import { Routes } from '@angular/router';
import { authGuard } from './services/auth.guard';
import { LayoutComponent } from './layout/layout';
import { Login } from './components/auth/login/login';
import { Register } from './components/auth/register/register';

export const routes: Routes = [
  {
    path: '',
    component: LayoutComponent,
    canActivate: [authGuard],
    children: [
      { path: '', redirectTo: '/dashboard', pathMatch: 'full' },
      {
        path: 'dashboard',
        loadComponent: () =>
          import('./components/dashboard/dashboard').then(c => c.DashboardComponent),
      },
      {
        path: 'booking',
        loadComponent: () =>
          import('./pages/booking/booking.component').then(c => c.BookingComponent),
      },
    ],
  },
  {
    path: 'login',
    component: Login,
  },
  {
    path: 'register',
    component: Register,
  },
  {
    path: '**',
    redirectTo: 'login',
  },
];
