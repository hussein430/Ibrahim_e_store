import { IUserData } from './user-data';

export interface IAuthResponse {
  status: string;
  token: string;
  data: IUserData;
}
