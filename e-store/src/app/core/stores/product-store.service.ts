// src/app/brand/store/brand.store.ts
import { computed } from '@angular/core';
import {
  patchState,
  signalStore,
  withComputed,
  withMethods,
  withState,
} from '@ngrx/signals';
import { IProduct, IProductsApiResponse } from '../types/product';

interface ProductState {
  products: IProduct[];
  total: number;
  currentPage: number;
  pageCount: number;
}

const initialState: ProductState = {
  products: [],
  total: 0,
  currentPage: 1,
  pageCount: 0,
};

export const ProductStore = signalStore(
  { providedIn: 'root' },
  withState(initialState),
  withComputed(({ products: brands }) => ({
    hasProducts: computed(() => brands().length > 0),
  })),
  withMethods((store) => ({
    setProducts(response: IProductsApiResponse) {
      patchState(store, {
        products: response.data,
        total: response.length,
        currentPage: response.pageRuselts.page,
        pageCount: response.pageRuselts.pageCount,
      });
    },
    clearProducts() {
      patchState(store, {
        products: [],
        total: 0,
        currentPage: 1,
        pageCount: 0,
      });
    },
    removeProducts(id: string) {
      patchState(store, {
        products: store.products().filter((b) => b._id !== id),
      });
    },
  }))
);
