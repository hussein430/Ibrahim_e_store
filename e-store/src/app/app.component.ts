import { Component, inject, PLATFORM_ID } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { SignInService } from './core/services/auth/sign-in.service';
import { ApiService } from './shared/services/api.service';
import { isPlatformBrowser } from '@angular/common';
import { ThemeService } from './shared/services/theme.service';
@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
  providers: [SignInService, ApiService, ThemeService],
})
export class AppComponent {
  private readonly signInService = inject(SignInService);
  readonly themeService = inject(ThemeService);

  private platformId = inject(PLATFORM_ID);
  ngOnInit() {
    if (isPlatformBrowser(this.platformId)) {
      this.signInService.loadUserFromToken();
    }
  }
}
