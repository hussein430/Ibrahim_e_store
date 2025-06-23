// src/app/brand/store/brand.store.ts
import { computed } from '@angular/core';
import {
  patchState,
  signalStore,
  withComputed,
  withMethods,
  withState,
} from '@ngrx/signals';
import { IBrand, IBrandApiResponse } from '../types/brand';

interface BrandState {
  brands: IBrand[];
  total: number;
  currentPage: number;
  pageCount: number;
}

const initialState: BrandState = {
  brands: [],
  total: 0,
  currentPage: 1,
  pageCount: 0,
};

export const BrandStore = signalStore(
  { providedIn: 'root' },
  withState(initialState),
  withComputed(({ brands }) => ({
    hasBrands: computed(() => brands().length > 0),
  })),
  withMethods((store) => ({
    setBrands(response: IBrandApiResponse) {
      patchState(store, {
        brands: response.data,
        total: response.length,
        currentPage: response.pageRuselts.page,
        pageCount: response.pageRuselts.pageCount,
      });
    },
    clearBrands() {
      patchState(store, {
        brands: [],
        total: 0,
        currentPage: 1,
        pageCount: 0,
      });
    },
    removeBrand(id: string) {
      patchState(store, {
        brands: store.brands().filter((b) => b._id !== id),
      });
    },
  }))
);
