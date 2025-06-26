// src/app/brand/store/brand.store.ts
import { computed } from '@angular/core';
import {
  patchState,
  signalStore,
  withComputed,
  withMethods,
  withState,
} from '@ngrx/signals';
import { IOrder, IOrdersResponse } from '../types/order';
interface OrderState {
  orders: IOrder[];
  total: number;
  currentPage: number;
  pageCount: number;
}

const initialState: OrderState = {
  orders: [],
  total: 0,
  currentPage: 1,
  pageCount: 0,
};

export const OrderStore = signalStore(
  { providedIn: 'root' },
  withState(initialState),
  withComputed(({ orders: orders }) => ({
    hasOrders: computed(() => orders().length > 0),
  })),
  withMethods((store) => ({
    setOrders(response: IOrdersResponse) {
      patchState(store, {
        orders: response.data,
        total: response.length,
        currentPage: response.pageResults.page,
        pageCount: response.pageResults.pageCount,
      });
    },
    clearOrders() {
      patchState(store, {
        orders: [],
        total: 0,
        currentPage: 1,
        pageCount: 0,
      });
    },
    removeOrders(id: string) {
      patchState(store, {
        orders: store.orders().filter((b) => b._id !== id),
      });
    },
  }))
);
