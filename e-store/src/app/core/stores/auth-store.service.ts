// src/app/auth/store/user.store.ts
import { computed, inject } from '@angular/core';
import {
  patchState,
  signalStore,
  withComputed,
  withMethods,
  withState,
} from '@ngrx/signals';
import { ISigninResponse } from '../types/signin-response';

export type UserState = {
  user: ISigninResponse['data'] | null;
  token: string | null;
};

const initialState: UserState = {
  user: null,
  token: null,
};

export const UserStore = signalStore(
  { providedIn: 'root' },
  withState(initialState),
  withComputed(({ user }) => ({
    isLoggedIn: computed(() => user() !== null),
    isAdmin: computed(() => user()?.role === 'admin'),
  })),
  withMethods((store) => ({
    setUserData(response: ISigninResponse) {
      patchState(store, {
        user: response.data,
        token: response.token,
      });
    },
    clearUser() {
      patchState(store, {
        user: null,
        token: null,
      });
      localStorage.removeItem('accessToken');
    },
  }))
);
