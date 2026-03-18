import { Route } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { provideTranslocoScope } from '@jsverse/transloco';
import { IcuComponent } from './icu/icu.component';

export const HomeRoutes: Route[] = [
  {
    path: '',
    providers: [
      provideTranslocoScope({
        scope: 'home',
        loader: {
          fr: () => import('./i18n/fr.json'),
          en: () => import('./i18n/en.json'),
        },
      }),
    ],
    children: [
      {
        path: '',
        component: HomeComponent,
      },
      {
        path: 'icu',
        component: IcuComponent,
      }
    ],
  },
];
