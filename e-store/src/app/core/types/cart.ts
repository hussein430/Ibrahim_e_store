export interface ICartAddProduct {
  productId: string;
  color: string | null;
}
export interface ICartUpdateCount {
  count: number;
}
export interface IApplyCoupon {
  couponName: string;
}
export interface ICartItem {
  _id: string;
  product: string;
  quantity: number;
  color: string;
  price: number;
}

export interface ICartData {
  _id: string;
  cartItems: ICartItem[];
  user: string;
  totalCartPrice: number;
}

export interface ICartResponse {
  numOfCartItems: number;
  data: ICartData;
}
