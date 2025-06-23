import { inject, Injectable } from '@angular/core';
import { BrandService } from '../brand/brand.service';
import { ApiQueryParams } from '../../types/query-params';
import { BrandStore } from '../../stores/brand-store.service';
import { IBrandReq } from '../../types/brand';
import { error } from 'console';

@Injectable({
  providedIn: 'root',
})
export class AdminBrandService {
  private readonly brandServices = inject(BrandService);
  readonly brandState = inject(BrandStore);

  getAll(params: ApiQueryParams) {
    this.brandServices.getAll(params).subscribe({
      next: (response) => {
        this.brandState.setBrands(response);
      },
      error: (error) => {
        console.log('there is some error: ' + error);
      },
    });
  }
  create(brand: IBrandReq) {
    return this.brandServices.create(brand)
  }
  getById(id: string) {
    return this.brandServices.getByAdi(id);
  }

  update(id: string, brand: IBrandReq) {
    return this.brandServices.update(id, brand);
  }

  delete(id: string) {
    this.brandServices.delete(id).subscribe({
      next: (response) => {
        console.log('brand deleted successfily');
        this.brandState.removeBrand(id);
      },
      error: (error) => {
        console.log('there is error in delete brand');
      },
    });
  }
}
