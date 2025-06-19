import { inject, Injectable } from '@angular/core';
import { ApiService } from '../../../shared/services/api.service';
import { IBrand } from '../../types/brand';
import { ApiQueryParams } from '../../types/query-params';
import { HttpParams } from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class BrandService {
  private readonly _apiService = inject(ApiService);

  create(brand: IBrand) {
    return this._apiService.post('brand', brand);
  }
  getAll(params: ApiQueryParams) {
    let httpParams = new HttpParams();
    for (const key in params) {
      if (params[key] !== undefined && params[key] !== null) {
        httpParams = httpParams.set(key, params[key]);
      }
    }

    return this._apiService.get('brand', httpParams);
  }

  getByAdi(id: string) {
    return this._apiService.getById('brand', id);
  }
  update(id: string, brand: IBrand) {
    return this._apiService.put(`brand`, id, brand);
  }
  delete(id: string) {
    return this._apiService.delete('brand', id);
  }
}
