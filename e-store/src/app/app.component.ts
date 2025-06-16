import { Component, inject, PLATFORM_ID } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { DividerModule } from 'primeng/divider';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { SignInService } from './core/services/auth/sign-in.service';
import { ApiService } from './shared/services/api.service';
import { isPlatformBrowser } from '@angular/common';
@Component({
  selector: 'app-root',
  imports: [DividerModule, ButtonModule, InputTextModule, RouterOutlet],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
  providers: [SignInService, ApiService],
})
export class AppComponent {
  private readonly signInService = inject(SignInService);
  private platformId = inject(PLATFORM_ID);
  ngOnInit() {
    if (isPlatformBrowser(this.platformId)) {
        this.signInService.loadUserFromToken();
    }
  }
}
