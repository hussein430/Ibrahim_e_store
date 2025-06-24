import { inject, Injectable } from '@angular/core';
import { ApiService } from '../../../shared/services/api.service';
import { ApiQueryParams } from '../../types/query-params';
import { HttpParams } from '@angular/common/http';
import { IProductReq, IProductsApiResponse } from '../../types/product';
@Injectable()
export class ProductService {
  private readonly _apiService = inject(ApiService);

  create(product: IProductReq | FormData) {
    return this._apiService.post('product', product);
  }
  getAll(params: ApiQueryParams) {
    let httpParams = new HttpParams();
    for (const key in params) {
      if (params[key] !== undefined && params[key] !== null) {
        httpParams = httpParams.set(key, params[key]);
      }
    }

    return this._apiService.get<IProductsApiResponse>('product', httpParams);
  }

  getByAdi(id: string) {
    return this._apiService.getById('product', id);
  }
  update(id: string, product: IProductReq) {
    return this._apiService.put(`product`, id, product);
  }
  delete(id: string) {
    return this._apiService.delete('product', id);
  }
}
