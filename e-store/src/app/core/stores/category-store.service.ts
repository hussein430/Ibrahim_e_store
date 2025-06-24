// src/app/brand/store/brand.store.ts
import { computed } from '@angular/core';
import {
  patchState,
  signalStore,
  withComputed,
  withMethods,
  withState,
} from '@ngrx/signals';
import { ICategory, ICategoryApiResponse } from '../types/category';

interface CategoryState {
  category: ICategory[];
  total: number;
  currentPage: number;
  pageCount: number;
}

const initialState: CategoryState = {
  category: [],
  total: 0,
  currentPage: 1,
  pageCount: 0,
};

export const CategoryStore = signalStore(
  { providedIn: 'root' },
  withState(initialState),
  withComputed(({ category }) => ({
    hasCategory: computed(() => category().length > 0),
  })),
  withMethods((store) => ({
    setCategory(response: ICategoryApiResponse) {
      patchState(store, {
        category: response.data,
        total: response.length,
        currentPage: response.pageRuselts.page,
        pageCount: response.pageRuselts.pageCount,
      });
    },
    clearCategory() {
      patchState(store, {
        category: [],
        total: 0,
        currentPage: 1,
        pageCount: 0,
      });
    },
    removeCategory(id: string) {
      patchState(store, {
        category: store.category().filter((b) => b._id !== id),
      });
    },
  }))
);
