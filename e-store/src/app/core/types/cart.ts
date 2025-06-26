export interface ICartAddProduct {
  productId: string;
  color: string | null;
}
export interface ICartUpdateCount {
  count: number;
}
export interface IApplayCoupon {
  couponName: string;
}
export interface CartItem {
  _id: string;
  product: string;
  quantity: number;
  color: string;
  price: number;
}

export interface CartData {
  _id: string;
  cartItems: CartItem[];
  user: string;
  totalCartPrice: number;
}

export interface CartResponse {
  numOfCartItems: number;
  data: CartData;
}
