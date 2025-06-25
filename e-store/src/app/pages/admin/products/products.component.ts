import { Component } from '@angular/core';
import { AdminProductsComponent } from '../../../components/admin/products/products.component';

@Component({
  selector: 'app-products-page',
  imports: [AdminProductsComponent],
  templateUrl: './products.component.html',
  styleUrl: './products.component.scss',
})
export class ProductsComponentPage {}
