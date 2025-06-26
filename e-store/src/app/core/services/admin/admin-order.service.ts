import { inject, Injectable } from '@angular/core';
import { ApiQueryParams } from '../../types/query-params';
import { OrderService } from '../order/order.service';
import { OrderStore } from '../../stores/order-store.service';
import { IOrderReq } from '../../types/order';

@Injectable()
export class AdminOrderService {
  private readonly orderServices = inject(OrderService);
  readonly OrderState = inject(OrderStore);
  create(cartId: string, order: IOrderReq) {
    return this.orderServices.create(cartId, order);
  }
  getAll(params: ApiQueryParams) {
    this.orderServices.getAll(params).subscribe({
      next: (response) => {
        this.OrderState.setOrders(response);
      },
      error: (error) => {
        console.log('there is some error: ' + error);
      },
    });
  }
  getById(id: string) {
    return this.orderServices.getById(id);
  }
  updateToPaid(id: string) {
    return this.orderServices.updateToPaid(id);
  }

  updateToDeliver(id: string) {
    return this.orderServices.updateToDeliver(id);
  }
  checkSession(cartId: string) {
    return this.orderServices.checkSession(cartId);
  }
}
