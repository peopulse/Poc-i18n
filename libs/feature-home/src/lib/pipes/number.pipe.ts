import { inject, Pipe, PipeTransform } from '@angular/core';
import { TranslocoService } from '@jsverse/transloco';

@Pipe({ name: 'numberI18n', standalone: true, pure: false })
export class NumberPipeI18n implements PipeTransform {
  private transloco = inject(TranslocoService);

  transform(value: number) {
    const currentLang = this.transloco.getActiveLang();
    return new Intl.NumberFormat(currentLang).format(value);
  }
}
