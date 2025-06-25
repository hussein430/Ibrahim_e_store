import { Component } from '@angular/core';
import { AddSubcategoryComponent } from "./add-subcategory/add-subcategory.component";

@Component({
  selector: 'app-subcategories',
  imports: [AddSubcategoryComponent],
  templateUrl: './subcategories.component.html',
  styleUrl: './subcategories.component.scss'
})
export class SubcategoriesComponent {

}
