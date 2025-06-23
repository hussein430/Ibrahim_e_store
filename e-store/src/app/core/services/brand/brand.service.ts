import { inject, Injectable } from '@angular/core';
import { ApiService } from '../../../shared/services/api.service';
import { ApiQueryParams } from '../../types/query-params';
import { HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { IBrandApiResponse, IBrandReq } from '../../types/brand';

@Injectable({
  providedIn: 'root',
})
export class BrandService {
  private readonly _apiService = inject(ApiService);

  create(brand: IBrandReq | FormData) {
    return this._apiService.post('brand', brand);
  }
  getAll(params: ApiQueryParams) {
    let httpParams = new HttpParams();
    for (const key in params) {
      if (params[key] !== undefined && params[key] !== null) {
        httpParams = httpParams.set(key, params[key]);
      }
    }

    return this._apiService.get<IBrandApiResponse>('brand', httpParams);
  }

  getByAdi(id: string) {
    return this._apiService.getById('brand', id);
  }
  update(id: string, brand: IBrandReq) {
    return this._apiService.put(`brand`, id, brand);
  }
  delete(id: string) {
    return this._apiService.delete('brand', id);
  }
}
