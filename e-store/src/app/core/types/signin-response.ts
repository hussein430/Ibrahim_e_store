import { IUserData } from './user-data';

export interface ISigninResponse {
  status: string;
  token: string;
  data: IUserData;
}
