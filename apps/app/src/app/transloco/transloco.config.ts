import { TranslocoOptions } from '@jsverse/transloco';
import { TranslocoHttpLoader } from './transloco-loader.service';
import { isDevMode } from '@angular/core';

export const translocoOptions: TranslocoOptions = {
  config: {
    availableLangs: ['fr', 'en'],
    defaultLang: 'fr',
    fallbackLang: 'fr',
    missingHandler: {
      useFallbackTranslation: true,
    },
    reRenderOnLangChange: true,
    prodMode: !isDevMode(),
    flatten: {
      aot: !isDevMode(),
    },
  },
  loader: TranslocoHttpLoader,
};

// Permet de précharger les lang sélectionné. Cela précharge uniquement les fichiers définis dans l'app (/apps/app/public/i18n)
export const translocoPreloadLangs: string[] = ['en', 'fr'];
