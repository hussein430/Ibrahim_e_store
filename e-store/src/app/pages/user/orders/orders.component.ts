import { Component } from '@angular/core';
import { MyAccountComponent } from "../../../components/user/my-account/my-account.component";

@Component({
  selector: 'app-orders-page',
  imports: [MyAccountComponent],
  templateUrl: './orders.component.html',
  styleUrl: './orders.component.scss'
})
export class OrdersComponentPage {

}
