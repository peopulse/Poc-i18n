import { ChangeDetectorRef, inject } from '@angular/core';
import { TranslocoService } from '@jsverse/transloco';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

export abstract class TranslocoReactivePipe {
  private transloco = inject(TranslocoService);
  private cdr = inject(ChangeDetectorRef);

  currentLang = this.transloco.getActiveLang();

  constructor() {
    this.transloco.langChanges$.pipe(takeUntilDestroyed()).subscribe(() => {
      this.currentLang = this.transloco.getActiveLang();
      this.cdr.markForCheck();
    });
  }
}
