import { Component, inject } from '@angular/core';
import { TranslocoDirective } from '@jsverse/transloco';
import { UserService } from '../services/user.service';

@Component({
  selector: 'lib-profile',
  imports: [TranslocoDirective],
  templateUrl: './profile.component.html',
  styleUrl: './profile.component.scss',
})
export class ProfileComponent {
  userService = inject(UserService)

  login() {
    this.userService.logUser().subscribe()
  }
}
