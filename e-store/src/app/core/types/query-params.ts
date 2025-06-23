export interface ApiQueryParams {
  page?: number;
  limit?: number;
  sort?: string;
  fields?: string;
  keyword?: string;
  [key: string]: any; // For dynamic filters like price[gte], rating[lt], etc.
}
export interface ISignUp {
  name: string;
  email: string;
  password: string;
  passwordConfirm: string;
  phone: Number;
}
