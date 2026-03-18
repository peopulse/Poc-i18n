import { inject, provideAppInitializer } from '@angular/core';
import { TranslocoService } from '@jsverse/transloco';

function preloadBrowserLang() {
  const translocoService = inject(TranslocoService);

  const userLang = navigator.language;
  const lang = userLang.split('-')[0];

  const availableLangs: string[] =
    translocoService.getAvailableLangs() as string[];
  if (!availableLangs.includes(lang)) return

  translocoService.setActiveLang(lang);
  return translocoService.load(lang);
}

export function providePreloadUserLang() {
  return provideAppInitializer(preloadBrowserLang);
}
