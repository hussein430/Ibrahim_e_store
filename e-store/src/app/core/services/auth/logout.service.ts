import { inject, Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { UserStore } from '../../stores/auth-store.service';

@Injectable()
export class LogoutService {
  private _router = inject(Router);
  private _userStore = inject(UserStore);
  logOut() {
    this._userStore.clearUser();
    this._router.navigate(['auth', 'sign-in']);
  }
}
