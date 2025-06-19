import { Component, inject } from '@angular/core';
import { UserStore } from '../../core/stores/auth-store.service';
import { LogoutService } from '../../core/services/auth/logout.service';
import { RouterModule } from '@angular/router';
import { MenuModule } from 'primeng/menu';
import { BadgeModule } from 'primeng/badge';
import { RippleModule } from 'primeng/ripple';
import { AvatarModule } from 'primeng/avatar';
import { ThemeService } from '../../shared/services/theme.service';
import { ButtonModule } from 'primeng/button';
import { Image } from 'primeng/image';
import { ToggleSwitch } from 'primeng/toggleswitch';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-admin-layout',
  imports: [
    RouterModule,
    MenuModule,
    BadgeModule,
    RippleModule,
    AvatarModule,
    ButtonModule,
    Image,
    ToggleSwitch,
    FormsModule,
  ],
  templateUrl: './admin-layout.component.html',
  styleUrl: './admin-layout.component.scss',
  providers: [LogoutService],
})
export class AdminLayoutComponent {
  readonly Userstore = inject(UserStore);
  private readonly _logoutService = inject(LogoutService);
  private readonly themeService = inject(ThemeService);
  readonly theme = inject(ThemeService);
  checked: boolean = false;

  onLogout() {
    this._logoutService.logOut();
  }

  toggleTheme() {
    this.themeService.toggleTheme(this.checked);
  }
}
