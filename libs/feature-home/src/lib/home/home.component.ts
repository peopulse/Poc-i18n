import { Component } from '@angular/core';
import { TranslocoDirective } from '@jsverse/transloco';
import { DateTime } from 'luxon';
import { LuxonDatePipe } from '../pipes/date.pipe';
import { NumberPipeI18n } from '../pipes/number.pipe';
import { PercentPipeI18n } from '../pipes/percent.pipe';
import { CurrencyPipeI18n } from '../pipes/currency.pipe';

@Component({
  selector: 'lib-home',
  imports: [
    TranslocoDirective,
    LuxonDatePipe,
    NumberPipeI18n,
    PercentPipeI18n,
    CurrencyPipeI18n,
  ],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss',
})
export class HomeComponent {
  currentDate = DateTime.now();
  number = 12.78;
  percent = 0.2678;
  currency = 1234.78;
}
