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
      {
        path: 'chat',
        loadComponent: () =>
          import('./components/chat/chat').then(c => c.Chat),
      },
      {
        path: 'users',
        loadComponent: () =>
          import('./components/users/users').then(c => c.Users),
      },
      {
        path: 'recipies',
        loadComponent: () =>
          import('./components/recipies/recipies').then(c => c.RecipiesComponent),
      },
      {
        path: 'posts',
        loadComponent: () =>
          import('./components/posts/posts').then(c => c.Posts),
      },
      {
        path: 'search',
        loadComponent: () =>
          import('./components/search/search').then(c => c.Search),
      },
      {
        path: 'hero',
        loadComponent: () =>
          import('./components/hero/hero').then(c => c.Hero),
      }
      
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
