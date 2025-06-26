import { IUserData } from './auth';
import { ICartItem } from './cart';

export interface IOrderReq {
  details: string;
  phone: string;
  city: string;
  postalCode: string;
}
export interface IOrder {
  _id: string;
  isPaid?: boolean;
  isDelivered: boolean;
  user: IUserData;
  cartItems: ICartItem[];
  taxPrice: number;
  shippingPrice: number;
  totalPrice: number;
  paymentType: string;
}

export interface IOrdersResponse {
  status: string;
  length: number;
  pageResults: {
    page: number;
    limit: number;
    pageCount: number;
  };
  data: IOrder[];
}
