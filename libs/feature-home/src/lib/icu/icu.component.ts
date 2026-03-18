import { Component, model, signal } from '@angular/core';
import { TranslocoDirective } from '@jsverse/transloco';
import { form, FormField } from '@angular/forms/signals';

@Component({
  selector: 'lib-home',
  imports: [TranslocoDirective, FormField],
  templateUrl: './icu.component.html',
  styleUrl: './icu.component.scss',
})
export class IcuComponent {
  formModel = signal({
    count: 0,
  });
  form = form(this.formModel);
}
