// theme.service.ts
import { Injectable, inject } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class ThemeService {
  toggleTheme(isDark: boolean) {
    const element = document.querySelector('html');
    if (element !== null) {
      if (isDark) {
        element.classList.add('my-app-dark');
      } else {
        element.classList.remove('my-app-dark');
      }
    }
  }
}
