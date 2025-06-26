export interface IAuthState {
  token: string | null;
  user: IUserData | null;
  isLoading: boolean;
  error: string | null;
}
export interface ISignUp {
  name: string;
  email: string;
  password: string;
  passwordConfirm: string;
  phone: Number;
}

export interface IUserData {
  _id: string;
  name: string;
  email: string;
  password: string;
  role: string;
  address: any[];
  wishlist: any[];
  active: boolean;
}
export interface IAuthResponse {
  status: string;
  token: string;
  data: IUserData;
}
