import { inject, Injectable } from '@angular/core';
import { TranslocoService } from '@jsverse/transloco';

@Injectable({ providedIn: 'root' })
export class I18nNumberService {
  private readonly translocoService = inject(TranslocoService);

  formatCurrency(value: number, currency = 'EUR') {
    return new Intl.NumberFormat(this.translocoService.getActiveLang(), {
      style: 'currency',
      currency,
    }).format(value);
  }

  formatPercent(value: number) {
    return new Intl.NumberFormat(this.translocoService.getActiveLang(), {
      style: 'percent',
      maximumFractionDigits: 2,
    }).format(value);
  }

  formatNumber(value: number) {
    return new Intl.NumberFormat(this.translocoService.getActiveLang()).format(
      value,
    );
  }
}
