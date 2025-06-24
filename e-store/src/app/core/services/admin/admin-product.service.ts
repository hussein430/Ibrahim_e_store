import { inject, Injectable } from '@angular/core';
import { ApiQueryParams } from '../../types/query-params';
import { ProductService } from '../products/products.service';
import { ProductStore } from '../../stores/product-store.service';
import { IProductReq } from '../../types/product';
@Injectable()
export class AdminProductService {
  private readonly productServices = inject(ProductService);
  readonly productState = inject(ProductStore);

  getAll(params: ApiQueryParams) {
    this.productServices.getAll(params).subscribe({
      next: (response) => {
        this.productState.setProducts(response);
      },
      error: (error) => {
        console.log('there is some error: ' + error);
      },
    });
  }
  create(product: IProductReq | FormData) {
    return this.productServices.create(product);
  }
  getById(id: string) {
    return this.productServices.getByAdi(id);
  }

  update(id: string, product: IProductReq) {
    return this.productServices.update(id, product);
  }

  delete(id: string) {
    this.productServices.delete(id).subscribe({
      next: (response) => {
        console.log('product deleted successfily');
        this.productState.removeProducts(id);
      },
      error: (error) => {
        console.log('there is error in delete product');
      },
    });
  }
}
