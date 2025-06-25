import { Component } from '@angular/core';
import { AllOrdersComponent } from "./all-orders/all-orders.component";
import { AllOrderDetailsComponent } from "./all-order-details/all-order-details.component";

@Component({
  selector: 'app-orders',
  imports: [AllOrdersComponent, AllOrderDetailsComponent],
  templateUrl: './orders.component.html',
  styleUrl: './orders.component.scss'
})
export class OrdersComponent {

}
