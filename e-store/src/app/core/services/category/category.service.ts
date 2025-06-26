import { inject, Injectable } from '@angular/core';
import { ApiService } from '../../../shared/services/api.service';
import { ApiQueryParams } from '../../types/query-params';
import { HttpParams } from '@angular/common/http';
import { ICategoryApiResponse, ICategory } from '../../types/category';
@Injectable()
export class CategoryService {
  private readonly _apiService = inject(ApiService);

  create(category: ICategory | FormData) {
    return this._apiService.post('category', category);
  }
  getAll(params: ApiQueryParams) {
    let httpParams = new HttpParams();
    for (const key in params) {
      if (params[key] !== undefined && params[key] !== null) {
        httpParams = httpParams.set(key, params[key]);
      }
    }

    return this._apiService.get<ICategoryApiResponse>('category', httpParams);
  }

  getByAdi(id: string) {
    return this._apiService.getById('category', id);
  }
  update(id: string, category: ICategory) {
    return this._apiService.put(`category`, id, category);
  }
  delete(id: string) {
    return this._apiService.delete('category', id);
  }
}
