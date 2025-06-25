import { Component } from '@angular/core';
import { AddBrandComponent } from './add-brand/add-brand.component';

@Component({
  selector: 'app-brands',
  imports: [AddBrandComponent],
  templateUrl: './brands.component.html',
  styleUrl: './brands.component.scss',
})
export class BrandsComponent {}
