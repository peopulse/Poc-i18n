import { inject, Pipe, PipeTransform } from '@angular/core';
import { TranslocoService } from '@jsverse/transloco';

@Pipe({ name: 'currencyI18n', standalone: true, pure: false })
export class CurrencyPipeI18n implements PipeTransform {
  private transloco = inject(TranslocoService);

  transform(value: number, currency = 'EUR') {
    const currentLang = this.transloco.getActiveLang();
    return new Intl.NumberFormat(currentLang, {
      style: 'currency',
      currency,
    }).format(value);
  }
}
