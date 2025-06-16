import { IUserData } from './user-data';

export interface IAuthState {
  token: string | null;
  user: IUserData | null;
  isLoading: boolean;
  error: string | null;
}
