import { inject, Pipe, PipeTransform } from '@angular/core';
import { DateTime, DateTimeFormatOptions } from 'luxon';
import { TranslocoService } from '@jsverse/transloco';

@Pipe({
  name: 'luxonDate',
  standalone: true,
  pure: false,
})
export class LuxonDatePipe implements PipeTransform {
  private transloco = inject(TranslocoService);

  transform(
    value: DateTime | string | Date | number,
    format: DateTimeFormatOptions = DateTime.DATETIME_FULL,
  ): string {
    const currentLang = this.transloco.getActiveLang();

    let date: DateTime;

    if (value instanceof DateTime) {
      date = value;
    } else {
      date = DateTime.fromJSDate(new Date(value));
    }

    return date.setLocale(currentLang).toLocaleString(format);
  }
}
