import { inject, Injectable } from '@angular/core';
import { ApiQueryParams } from '../../types/query-params';
import { CategoryService } from '../brand/category.service';
import { CategoryStore } from '../../stores/category-store.service';
import { ICategoryReq } from '../../types/category';

@Injectable({
  providedIn: 'root',
})
export class AdminCategoryService {
  private readonly categoryServices = inject(CategoryService);
  readonly categoryState = inject(CategoryStore);

  getAll(params: ApiQueryParams) {
    this.categoryServices.getAll(params).subscribe({
      next: (response) => {
        this.categoryState.setCategory(response);
      },
      error: (error) => {
        console.log('there is some error: ' + error);
      },
    });
  }
  create(category: ICategoryReq | FormData) {
    return this.categoryServices.create(category);
  }
  getById(id: string) {
    return this.categoryServices.getByAdi(id);
  }

  update(id: string, category: ICategoryReq) {
    return this.categoryServices.update(id, category);
  }

  delete(id: string) {
    this.categoryServices.delete(id).subscribe({
      next: (response) => {
        console.log('category deleted successfily');
        this.categoryState.removeCategory(id);
      },
      error: (error) => {
        console.log('there is error in delete category');
      },
    });
  }
}
