import { Injectable, Inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

@Injectable({ providedIn: 'root' })
export class ThemeService {
  private readonly darkClass = 'dark-theme';
  private readonly storageKey = 'user-theme';
  private isBrowser: boolean;

  constructor(@Inject(PLATFORM_ID) private platformId: Object) {
    this.isBrowser = isPlatformBrowser(platformId);
    if (this.isBrowser) {
      this.loadTheme();
    }
  }

  private loadTheme(): void {
    const savedTheme = localStorage.getItem(this.storageKey);
    if (savedTheme === 'dark') {
      document.body.classList.add(this.darkClass);
    } else {
      document.body.classList.remove(this.darkClass);
    }
  }

  toggleTheme(): void {
    if (!this.isBrowser) return;

    const isDark = document.body.classList.toggle('dark-theme');
    localStorage.setItem('user-theme', isDark ? 'dark' : 'light');
  }

  setDark(): void {
    if (!this.isBrowser) return;

    document.body.classList.add(this.darkClass);
    localStorage.setItem(this.storageKey, 'dark');
  }

  setLight(): void {
    if (!this.isBrowser) return;

    document.body.classList.remove(this.darkClass);
    localStorage.setItem(this.storageKey, 'light');
  }

  isDarkMode(): boolean {
    if (!this.isBrowser) return false;
    return document.body.classList.contains(this.darkClass);
  }
}
