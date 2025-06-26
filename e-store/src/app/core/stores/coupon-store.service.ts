// src/app/brand/store/brand.store.ts
import { computed } from '@angular/core';
import {
  patchState,
  signalStore,
  withComputed,
  withMethods,
  withState,
} from '@ngrx/signals';
import { ICoupon, ICouponApiResponse } from '../types/coupons';

interface CouponState {
  coupons: ICoupon[];
  total: number;
  currentPage: number;
  pageCount: number;
}

const initialState: CouponState = {
  coupons: [],
  total: 0,
  currentPage: 1,
  pageCount: 0,
};

export const CouponStore = signalStore(
  { providedIn: 'root' },
  withState(initialState),
  withComputed(({ coupons: coupons }) => ({
    hasCoupons: computed(() => coupons().length > 0),
  })),
  withMethods((store) => ({
    setCoupons(response: ICouponApiResponse) {
      patchState(store, {
        coupons: response.data,
        total: response.length,
        currentPage: response.pageResults.page,
        pageCount: response.pageResults.pageCount,
      });
    },
    clearCoupons() {
      patchState(store, {
        coupons: [],
        total: 0,
        currentPage: 1,
        pageCount: 0,
      });
    },
    removeCoupons(id: string) {
      patchState(store, {
        coupons: store.coupons().filter((b) => b._id !== id),
      });
    },
  }))
);
