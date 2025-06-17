import { inject, Injectable } from '@angular/core';
import { IAuthResponse } from '../../types/auth-response';
import { ApiService } from '../../../shared/services/api.service';
import { ISignUp } from '../../types/sign-up';

@Injectable({
  providedIn: 'root',
})
export class SignUpService {
  private readonly _apiService = inject(ApiService);
  private signINSorceData(user: ISignUp) {
    return this._apiService.post<IAuthResponse>('auth/signup', user);
  }
  signUp(user: ISignUp) {
    this.signINSorceData(user).subscribe({
      next: (response) => {
        console.log('sign up successful:', response);
      },
      error: (error) => {
        console.log('sign up failed:', error);
      },
    });
  }
}
