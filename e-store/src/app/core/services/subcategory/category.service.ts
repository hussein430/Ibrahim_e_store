import { inject, Injectable } from '@angular/core';
import { ApiService } from '../../../shared/services/api.service';
import { ApiQueryParams } from '../../types/query-params';
import { HttpParams } from '@angular/common/http';
import { ISubcategoryApiResponse, ISubcategoryReq } from '../../types/subcategory';
@Injectable()
export class SubCategoryService {
  private readonly _apiService = inject(ApiService);

  create(subcategory: ISubcategoryReq | FormData) {
    return this._apiService.post('subcategory', subcategory);
  }
  getAll(params: ApiQueryParams) {
    let httpParams = new HttpParams();
    for (const key in params) {
      if (params[key] !== undefined && params[key] !== null) {
        httpParams = httpParams.set(key, params[key]);
      }
    }

    return this._apiService.get<ISubcategoryApiResponse>('subcategory', httpParams);
  }

  getByAdi(id: string) {
    return this._apiService.getById('subcategory', id);
  }
  update(id: string, category: ISubcategoryReq) {
    return this._apiService.put(`subcategory`, id, category);
  }
  delete(id: string) {
    return this._apiService.delete('subcategory', id);
  }
}
