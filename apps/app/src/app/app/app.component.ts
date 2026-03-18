import { Component, inject } from '@angular/core';
import { RouterModule } from '@angular/router';
import { TranslocoDirective, TranslocoPipe, TranslocoService } from '@jsverse/transloco';
import { Settings } from 'luxon';

@Component({
  imports: [RouterModule, TranslocoDirective, TranslocoPipe],
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
})
export class AppComponent {
  private readonly translocoService = inject(TranslocoService);

  constructor() {
    this.translocoService.langChanges$.subscribe((lang) => {
      console.log('lang changed', lang);
      Settings.defaultLocale = lang;
    })
  }

  selectLang(event: any): void {
    const lang = event.target.value;
    this.translocoService.setActiveLang(lang);
  }
}
