import { Component } from '@angular/core';
import { AddAddressComponent } from "./add-address/add-address.component";
import { AllAddressComponent } from "./all-address/all-address.component";
import { EditAddressComponent } from "./edit-address/edit-address.component";

@Component({
  selector: 'app-address',
  imports: [AddAddressComponent, AllAddressComponent, EditAddressComponent],
  templateUrl: './address.component.html',
  styleUrl: './address.component.scss'
})
export class AddressComponent {

}
