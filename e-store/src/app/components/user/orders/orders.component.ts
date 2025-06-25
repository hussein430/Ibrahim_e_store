import { Component } from '@angular/core';
import { AllAddressComponent } from "../address/all-address/all-address.component";

@Component({
  selector: 'app-orders',
  imports: [AllAddressComponent],
  templateUrl: './orders.component.html',
  styleUrl: './orders.component.scss'
})
export class OrdersComponent {

}
