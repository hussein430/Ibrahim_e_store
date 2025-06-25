import { Component } from '@angular/core';
import { ProductsComponent } from "../../products/products.component";
@Component({
  selector: 'app-products-page',
  imports: [ProductsComponent],
  templateUrl: './products.component.html',
  styleUrl: './products.component.scss'
})
export class ProductsComponentPage {

}
