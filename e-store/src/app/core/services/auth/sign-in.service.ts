import { inject, Injectable } from '@angular/core';
import { ApiService } from '../../../shared/services/api.service';
import { Router } from '@angular/router';
import { ISigninResponse } from '../../types/signin-response';
import { UserStore } from '../../stores/auth-store.service';

@Injectable()
export class SignInService {
  private readonly _apiService = inject(ApiService);
  private _router = inject(Router);
  private readonly _userStore = inject(UserStore);

  private signINSorceData(email: string, password: string) {
    return this._apiService.post<ISigninResponse>('auth/signin', {
      email,
      password,
    });
  }

  login(email: string, password: string) {
    this.signINSorceData(email, password).subscribe({
      next: (response) => {
        this._userStore.setUserData(response);
        console.log('Login successful:', response);
        if (response.data.role === 'admin') this._router.navigate(['/admin']);
        else this._router.navigate(['/user']);

        this.saveTokenInLocalStorage(response);
      },
      error: (error) => {
        console.error('Login failed:', error);
      },
    });
  }
  private saveTokenInLocalStorage(tResp: any): void {
    const { token } = tResp;
    localStorage.setItem('accessToken', token);
  }
  loadUserFromToken() {
    const token = localStorage.getItem('accessToken');
    if (!token) return;
    this._apiService.get<ISigninResponse>('user/getmydata').subscribe({
      next: (response) => {
        this._userStore.setUserData(response);
      },
      error: (err) => {
        console.error('Failed to load user from token', err);
        this._userStore.clearUser();
      },
    });
  }
}
