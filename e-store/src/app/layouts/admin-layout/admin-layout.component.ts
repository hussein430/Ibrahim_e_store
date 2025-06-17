import { Component, inject } from '@angular/core';
import { UserStore } from '../../core/stores/auth-store.service';
import { LogoutService } from '../../core/services/auth/logout.service';
import { RouterModule } from '@angular/router';
import { MenuModule } from 'primeng/menu';
import { BadgeModule } from 'primeng/badge';
import { RippleModule } from 'primeng/ripple';
import { AvatarModule } from 'primeng/avatar';
@Component({
  selector: 'app-admin-layout',
  imports: [RouterModule, MenuModule, BadgeModule, RippleModule, AvatarModule],
  templateUrl: './admin-layout.component.html',
  styleUrl: './admin-layout.component.scss',
  providers: [LogoutService],
})
export class AdminLayoutComponent {
  readonly Userstore = inject(UserStore);
  private readonly _logoutService = inject(LogoutService);
  onLogout() {
    this._logoutService.logOut();
  }
}
