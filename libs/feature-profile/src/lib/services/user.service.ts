import { effect, inject, Injectable, signal } from '@angular/core';
import { delay, Observable, of, tap } from 'rxjs';
import { TranslocoService } from '@jsverse/transloco';

export interface User {
  name: string;
  lang: string;
}

@Injectable({ providedIn: 'root' })
export class UserService {
  translocoService = inject(TranslocoService);

  user = signal<User | undefined>(undefined);

  private _changeLang = effect(() => {
    const user = this.user();
    console.log('user effect', user);
    if (!user) return;

    const lang = user.lang;
    console.log('set active lang from user config', lang);
    this.translocoService.setActiveLang(lang);
  });

  logUser(): Observable<User> {
    const user: User = {
      name: 'John Doe',
      lang: 'en',
    };

    return of(user).pipe(
      delay(250),
      tap((user) => this.user.set(user)),
    );
  }
}
