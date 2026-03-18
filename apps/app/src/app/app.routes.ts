import { Route } from '@angular/router';

export const appRoutes: Route[] = [
  {
    path: '',
    redirectTo: 'home',
    pathMatch: 'full',
  },
  {
    path: 'home',
    loadChildren: () =>
      import('@i18n-poc/feature-home').then((m) => m.HomeRoutes),
  },
  {
    path: 'profile',
    loadChildren: () =>
      import('@i18n-poc/feature-profile').then((m) => m.ProfileRoutes),
  }
];
