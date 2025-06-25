import { inject, Injectable } from '@angular/core';
import { ApiQueryParams } from '../../types/query-params';
import { CouponService } from '../coupon/brand.service';
import { CouponStore } from '../../stores/coupon-store.service';
import { ICouponReq } from '../../types/coupons';
@Injectable()
export class AdminCouponService {
  private readonly couponServices = inject(CouponService);
  readonly couponState = inject(CouponStore);

  getAll(params: ApiQueryParams) {
    this.couponServices.getAll(params).subscribe({
      next: (response) => {
        this.couponState.setCoupons(response);
      },
      error: (error) => {
        console.log('there is some error: ' + error);
      },
    });
  }
  create(coupon: ICouponReq | FormData) {
    return this.couponServices.create(coupon);
  }
  getById(id: string) {
    return this.couponServices.getByAdi(id);
  }

  update(id: string, coupon: ICouponReq) {
    return this.couponServices.update(id, coupon);
  }

  delete(id: string) {
    this.couponServices.delete(id).subscribe({
      next: (response) => {
        console.log('coupon deleted successfily');
        this.couponState.removeCoupons(id);
      },
      error: (error) => {
        console.log('there is error in delete coupon');
      },
    });
  }
}
