import { inject, Injectable } from '@angular/core';
import { ApiService } from '../../../shared/services/api.service';
import { ApiQueryParams } from '../../types/query-params';
import { HttpClient, HttpParams } from '@angular/common/http';
import { IOrderReq, IOrdersResponse } from '../../types/order';
import { environment } from '../../../../environments/environment';
@Injectable()
export class OrderService {
  private readonly _apiService = inject(ApiService);
  private http = inject(HttpClient);
  private baseUrl = environment.apiUrl;
  create(cartId: string, order: IOrderReq) {
    return this.http.post(`${this.baseUrl}/order/${cartId}`, order);
  }

  getAll(params: ApiQueryParams) {
    let httpParams = new HttpParams();
    for (const key in params) {
      if (params[key] !== undefined && params[key] !== null) {
        httpParams = httpParams.set(key, params[key]);
      }
    }

    return this._apiService.get<IOrdersResponse>('order', httpParams);
  }

  getById(id: string) {
    return this._apiService.getById('order', id);
  }
  updateToPaid(id: string) {
    return this.http.put(`${this.baseUrl}/order/${id}/pay`, null);
  }

  updateToDeliver(id: string) {
    return this.http.put(`${this.baseUrl}/order/${id}/deliver`, null);
  }
  checkSession(cartId: string) {
    return this.http.get(`${this.baseUrl}/order/checkout-session/${cartId}`);
  }
}
