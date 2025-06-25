import { Component } from '@angular/core';
import { FavoriteProductsComponent } from "./favorite-products/favorite-products.component";

@Component({
  selector: 'app-products',
  imports: [FavoriteProductsComponent],
  templateUrl: './products.component.html',
  styleUrl: './products.component.scss'
})
export class ProductsComponent {

}
