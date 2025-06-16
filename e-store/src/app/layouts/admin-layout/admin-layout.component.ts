import { Component, inject } from '@angular/core';
import { UserStore } from '../../core/stores/auth-store.service';
import { LogoutService } from '../../core/services/auth/logout.service';
@Component({
  selector: 'app-admin-layout',
  imports: [],
  templateUrl: './admin-layout.component.html',
  styleUrl: './admin-layout.component.scss',
  providers:[LogoutService]
})
export class AdminLayoutComponent {
  readonly Userstore = inject(UserStore);
  private readonly _logoutService = inject(LogoutService);
  onLogout() {
    this._logoutService.logOut();
  }
}
