import { Component, inject } from '@angular/core';
import { UserStore } from '../../core/stores/auth-store.service';
import { LogoutService } from '../../core/services/auth/logout.service';
import { RouterModule } from '@angular/router';
import { ThemeService } from '../../shared/services/theme.service';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-admin-layout',
  imports: [RouterModule, FormsModule],
  templateUrl: './admin-layout.component.html',
  styleUrl: './admin-layout.component.scss',
  providers: [LogoutService],
})
export class AdminLayoutComponent {
  readonly Userstore = inject(UserStore);
  private readonly _logoutService = inject(LogoutService);
  readonly themeService = inject(ThemeService);
  checked: boolean = false;

  onLogout() {
    this._logoutService.logOut();
  }

  toggleTheme() {
    this.themeService.toggleTheme();
  }
}
