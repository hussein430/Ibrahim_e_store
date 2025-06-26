// src/app/brand/store/brand.store.ts
import { computed } from '@angular/core';
import {
  patchState,
  signalStore,
  withComputed,
  withMethods,
  withState,
} from '@ngrx/signals';
import { ICartData, ICartResponse } from '../types/cart';

interface CartState {
  cart: ICartData;
  user: string;
  totalCartPrice: number;
  numOfCartItems: number;
}

const initialState: CartState = {
  cart: { _id: '', cartItems: [], user: '', totalCartPrice: 0 },
  user: '',
  totalCartPrice: 0,
  numOfCartItems: 0,
};

export const CartStore = signalStore(
  { providedIn: 'root' },
  withState(initialState),
  withComputed(({ cart: cart }) => ({
    hasCartItems: computed(() => cart().cartItems.length > 0),
  })),
  withMethods((store) => ({
    setCart(response: ICartResponse) {
      patchState(store, {
        cart: response.data,
        user: response.data.user,
        numOfCartItems: response.numOfCartItems,
        totalCartPrice: response.data.totalCartPrice,
      });
    },
    clearCart() {
      patchState(store, {
        cart: { _id: '', cartItems: [], user: '', totalCartPrice: 0 },
        user: '',
        numOfCartItems: 0,
        totalCartPrice: 0,
      });
    },
    removeCart(id: string) {
      const currentCart = store.cart();
      const updatedCartItems = currentCart.cartItems.filter(
        (b) => b._id !== id
      );

      patchState(store, {
        cart: {
          ...currentCart,
          cartItems: updatedCartItems,
          totalCartPrice: updatedCartItems.reduce(
            (acc, item) => acc + item.price * item.quantity,
            0
          ),
        },
        numOfCartItems: updatedCartItems.length,
        totalCartPrice: updatedCartItems.reduce(
          (acc, item) => acc + item.price * item.quantity,
          0
        ),
      });
    },
  }))
);
