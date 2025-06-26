import { inject, Injectable } from '@angular/core';
import { ApiService } from '../../../shared/services/api.service';
import { ApiQueryParams } from '../../types/query-params';
import { HttpClient, HttpParams } from '@angular/common/http';
import {
  IApplyCoupon,
  ICartAddProduct,
  ICartResponse,
  ICartUpdateCount,
} from '../../types/cart';
import { environment } from '../../../../environments/environment';
@Injectable()
export class CartService {
  private readonly _apiService = inject(ApiService);
  private http = inject(HttpClient);
  private baseUrl = environment.apiUrl;
  addProductToCart(category: ICartAddProduct) {
    return this._apiService.post('cart', category);
  }
  getUserCart(params: ApiQueryParams) {
    let httpParams = new HttpParams();
    for (const key in params) {
      if (params[key] !== undefined && params[key] !== null) {
        httpParams = httpParams.set(key, params[key]);
      }
    }

    return this._apiService.get<ICartResponse>('cart', httpParams);
  }

  updateCartCount(cartId: string, count: ICartUpdateCount) {
    return this._apiService.put(`cart`, cartId, count);
  }
  applyCoupon(coupon: IApplyCoupon) {
    return this.http.put(`${this.baseUrl}/cart/applyCoupon`, coupon);
  }
  RemoveSpecificItem(cartId: string) {
    return this._apiService.delete('cart', cartId);
  }
  ClearCart() {
    return this.http.delete(`${this.baseUrl}/cart`);
  }
}
