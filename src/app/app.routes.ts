import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    redirectTo: 'login',
  },
  {
    path: 'login',
    title: 'Sign In | RoutePulse',
    loadComponent: () => import('./features/auth/login/login').then((component) => component.Login),
  },
  {
    path: 'signup',
    title: 'Create Account | RoutePulse',
    loadComponent: () =>
      import('./features/auth/signup/signup').then((component) => component.Signup),
  },
  {
    path: '',
    loadComponent: () =>
      import('./layout/app-shell/app-shell').then((component) => component.AppShell),
    children: [
      {
        path: 'dashboard',
        title: 'Dashboard | RoutePulse',
        loadComponent: () =>
          import('./features/dashboard/dashboard').then((component) => component.Dashboard),
      },
      {
        path: 'deliveries',
        title: 'Deliveries | RoutePulse',
        loadComponent: () =>
          import('./features/deliveries/deliveries').then((component) => component.Deliveries),
      },
      {
        path: 'live-tracking',
        title: 'Live Tracking | RoutePulse',
        loadComponent: () =>
          import('./features/live-tracking/live-tracking').then(
            (component) => component.LiveTracking,
          ),
      },
    ],
  },
  {
    path: '**',
    redirectTo: 'login',
  },
];
