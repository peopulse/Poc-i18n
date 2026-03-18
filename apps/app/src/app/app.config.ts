import {
  ApplicationConfig,
  provideBrowserGlobalErrorListeners,
} from '@angular/core';
import { provideRouter } from '@angular/router';
import { appRoutes } from './app.routes';
import { provideHttpClient } from '@angular/common/http';
import { provideTransloco } from '@jsverse/transloco';
import {
  translocoOptions,
  translocoPreloadLangs,
} from './transloco/transloco.config';
import { provideTranslocoPreloadLangs } from '@jsverse/transloco-preload-langs';
import { providePreloadUserLang } from './transloco/preload-lang';
import { provideTranslocoMessageformat } from '@jsverse/transloco-messageformat';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(appRoutes),
    provideHttpClient(),
    provideTransloco(translocoOptions),
    provideTranslocoPreloadLangs(translocoPreloadLangs),
    providePreloadUserLang(),
    provideTranslocoMessageformat(),
  ],
};
