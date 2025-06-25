import { Component } from '@angular/core';
import { OrdersComponent } from "../../../components/admin/orders/orders.component";

@Component({
  selector: 'app-orders-page',
  imports: [OrdersComponent],
  templateUrl: './orders.component.html',
  styleUrl: './orders.component.scss',
})
export class OrdersComponentPage {}
