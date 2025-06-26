import { inject, Injectable } from '@angular/core';
import { ApiQueryParams } from '../../types/query-params';
import { CartService } from '../cart/cart.service';
import { CartStore } from '../../stores/cart-store.service';
import {
  IApplyCoupon,
  ICartAddProduct,
  ICartUpdateCount,
} from '../../types/cart';
@Injectable()
export class AdminCartService {
  private readonly cartServices = inject(CartService);
  readonly CartState = inject(CartStore);

  getUserCart(params: ApiQueryParams) {
    this.cartServices.getUserCart(params).subscribe({
      next: (response) => {
        this.CartState.setCart(response);
      },
      error: (error) => {
        console.log('there is some error: ' + error);
      },
    });
  }
  addProductToCart(product: ICartAddProduct) {
    return this.cartServices.addProductToCart(product);
  }

  updateCartCount(cartId: string, count: ICartUpdateCount) {
    return this.cartServices.updateCartCount(cartId, count);
  }
  applyCoupon(coupon: IApplyCoupon) {
    return this.cartServices.applyCoupon(coupon);
  }

  RemoveSpecificItem(id: string) {
    this.cartServices.RemoveSpecificItem(id).subscribe({
      next: (response) => {
        console.log('cart item deleted successfily');
      },
      error: (error) => {
        console.log('there is error in delete item cart');
        this.CartState.removeCart(id);
      },
    });
  }
  ClearCart() {
    this.cartServices.ClearCart().subscribe({
      next: (response) => {
        console.log('cart cleard successfily');
        this.CartState.clearCart();
      },
      error: (error) => {
        console.log('there is error in clear cart');
      },
    });
  }
}
