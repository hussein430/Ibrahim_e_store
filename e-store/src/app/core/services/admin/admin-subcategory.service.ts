import { inject, Injectable } from '@angular/core';
import { ApiQueryParams } from '../../types/query-params';
import { SubCategoryService } from '../subcategory/category.service';
import { SubcategoryStore } from '../../stores/subcategory-store.service';
import { ISubcategory } from '../../types/subcategory';

@Injectable()
export class AdminSubcategoryService {
  private readonly subcategoryServices = inject(SubCategoryService);
  readonly subcategoryState = inject(SubcategoryStore);

  getAll(params: ApiQueryParams) {
    this.subcategoryServices.getAll(params).subscribe({
      next: (response) => {
        this.subcategoryState.setSubcategory(response);
      },
      error: (error) => {
        console.log('there is some error: ' + error);
      },
    });
  }
  create(subcategory: ISubcategory | FormData) {
    return this.subcategoryServices.create(subcategory);
  }
  getById(id: string) {
    return this.subcategoryServices.getByAdi(id);
  }

  update(id: string, subcategory: ISubcategory) {
    return this.subcategoryServices.update(id, subcategory);
  }

  delete(id: string) {
    this.subcategoryServices.delete(id).subscribe({
      next: (response) => {
        console.log('subcategory deleted successfily');
        this.subcategoryState.removeSubcategory(id);
      },
      error: (error) => {
        console.log('there is error in delete subcategory');
      },
    });
  }
}
