import { inject, Injectable } from '@angular/core';
import { ApiService } from '../../../shared/services/api.service';
import { ApiQueryParams } from '../../types/query-params';
import { HttpParams } from '@angular/common/http';
import { ICouponApiResponse, ICouponReq } from '../../types/coupons';
@Injectable()
export class CouponService {
  private readonly _apiService = inject(ApiService);

  create(coupon: ICouponReq | FormData) {
    return this._apiService.post('coupon', coupon);
  }
  getAll(params: ApiQueryParams) {
    let httpParams = new HttpParams();
    for (const key in params) {
      if (params[key] !== undefined && params[key] !== null) {
        httpParams = httpParams.set(key, params[key]);
      }
    }

    return this._apiService.get<ICouponApiResponse>('coupon', httpParams);
  }

  getByAdi(id: string) {
    return this._apiService.getById('coupon', id);
  }
  update(id: string, coupon: ICouponReq) {
    return this._apiService.put(`coupon`, id, coupon);
  }
  delete(id: string) {
    return this._apiService.delete('coupon', id);
  }
}
