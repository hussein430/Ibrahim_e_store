import { Component } from '@angular/core';
import { MyAccountComponent } from "../../../components/user/my-account/my-account.component";

@Component({
  selector: 'app-my-account-page',
  imports: [MyAccountComponent],
  templateUrl: './my-account.component.html',
  styleUrl: './my-account.component.scss'
})
export class MyAccountComponentPage {

}
