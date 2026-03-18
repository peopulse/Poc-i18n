import { inject, Pipe, PipeTransform } from '@angular/core';
import { TranslocoService } from '@jsverse/transloco';

@Pipe({ name: 'percentI18n', standalone: true, pure: false })
export class PercentPipeI18n implements PipeTransform {
  private transloco = inject(TranslocoService);

  transform(value: number) {
    const currentLang = this.transloco.getActiveLang();
    return new Intl.NumberFormat(currentLang, {
      style: 'percent',
      maximumFractionDigits: 2,
    }).format(value);
  }
}
