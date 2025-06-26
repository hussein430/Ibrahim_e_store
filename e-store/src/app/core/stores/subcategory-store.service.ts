// src/app/brand/store/brand.store.ts
import { computed } from '@angular/core';
import {
  patchState,
  signalStore,
  withComputed,
  withMethods,
  withState,
} from '@ngrx/signals';
import { ISubcategory, ISubcategoryApiResponse } from '../types/subcategory';

interface SubcategoryState {
  subcategory: ISubcategory[];
  total: number;
  currentPage: number;
  pageCount: number;
}

const initialState: SubcategoryState = {
  subcategory: [],
  total: 0,
  currentPage: 1,
  pageCount: 0,
};

export const SubcategoryStore = signalStore(
  { providedIn: 'root' },
  withState(initialState),
  withComputed(({ subcategory: subcategories }) => ({
    hasSubcategory: computed(() => subcategories().length > 0),
  })),
  withMethods((store) => ({
    setSubcategory(response: ISubcategoryApiResponse) {
      patchState(store, {
        subcategory: response.data,
        total: response.length,
        currentPage: response.pageResults.page,
        pageCount: response.pageResults.pageCount,
      });
    },
    clearSubcategory() {
      patchState(store, {
        subcategory: [],
        total: 0,
        currentPage: 1,
        pageCount: 0,
      });
    },
    removeSubcategory(id: string) {
      patchState(store, {
        subcategory: store.subcategory().filter((b) => b._id !== id),
      });
    },
  }))
);
