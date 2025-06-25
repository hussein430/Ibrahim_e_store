import { Component } from '@angular/core';
import { AddProductsComponent } from './add-products/add-products.component';
import { AllProductsComponent } from './all-products/all-products.component';

@Component({
  selector: 'app-admin-products',
  imports: [AddProductsComponent, AllProductsComponent],
  templateUrl: './products.component.html',
  styleUrl: './products.component.scss',
})
export class AdminProductsComponent {}
