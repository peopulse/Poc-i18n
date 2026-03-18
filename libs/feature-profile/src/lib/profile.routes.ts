import { Route } from '@angular/router';
import { ProfileComponent } from './profile/profile.component';
import { provideTranslocoScope } from '@jsverse/transloco';

export const ProfileRoutes: Route[] = [
  {
    path: '',
    providers: [
      provideTranslocoScope({
        scope: 'profile',
        loader: {
          fr: () => import('./i18n/fr.json'),
          en: () => import('./i18n/en.json'),
        },
      }),
    ],
    children: [
      {
        path: '',
        component: ProfileComponent,
      },
    ],
  },
];
