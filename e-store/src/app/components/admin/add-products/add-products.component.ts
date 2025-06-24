import { CommonModule } from '@angular/common';
import { Component, inject, OnInit } from '@angular/core';
import {
  FormArray,
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { IProduct } from '../../../core/types/product';
import { ApiService } from '../../../shared/services/api.service';
import { ProductService } from '../../../core/services/products/products.service';
import { AdminProductService } from '../../../core/services/admin/admin-product.service';

@Component({
  selector: 'app-add-products',
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './add-products.component.html',
  styleUrl: './add-products.component.scss',
  providers: [AdminProductService, ApiService, ProductService],
})
export class AddProductsComponent implements OnInit {
  productForm!: FormGroup;
  imagePreviews: string[] = [];
  imageCover: string | null = null;
  private readonly _formBuilder = inject(FormBuilder);
  private readonly adminProductService = inject(AdminProductService);

  ngOnInit(): void {
    this.productForm = this._formBuilder.group({
      title: [
        '',
        [
          Validators.required,
          Validators.minLength(3),
          Validators.maxLength(200),
        ],
      ],
      description: ['', [Validators.required]],
      quantity: [0, [Validators.required, Validators.min(0)]],
      price: [0, [Validators.required, Validators.min(0)]],
      colors: this._formBuilder.array([]),
      imageCover: [null, Validators.required],
      images: this._formBuilder.array([]),
      category: ['', Validators.required],
      subcategory: this._formBuilder.array([]),
      brand: [''],
    });
  }

  get colors(): FormArray {
    return this.productForm.get('colors') as FormArray;
  }

  get images(): FormArray {
    return this.productForm.get('images') as FormArray;
  }

  get subcategory(): FormArray {
    return this.productForm.get('subcategory') as FormArray;
  }

  addColor() {
    this.colors.push(this._formBuilder.control(''));
  }
  removeColor(index: number) {
    this.colors.removeAt(index);
  }
  addSubcategory() {
    this.subcategory.push(this._formBuilder.control(''));
  }
  removeSubcategory(index: number) {
    this.subcategory.removeAt(index);
  }
  addImage() {
    this.images.push(
      this._formBuilder.control<File | null>(null, Validators.required)
    );
    this.imagePreviews.push('');
  }
  removeImage(index: number) {
    this.images.removeAt(index);
    this.imagePreviews.splice(index, 1);
  }

  onImageSelected(event: Event, index: number) {
    const input = event.target as HTMLInputElement;
    const file = input?.files?.[0];

    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        this.imagePreviews[index] = reader.result as string;
        this.images.at(index).setValue(file);
      };
      reader.readAsDataURL(file);
    }
  }
  onImageCoverSelected(event: Event) {
    const input = event.target as HTMLInputElement;
    const file = input?.files?.[0];

    if (file) {
      this.productForm.get('imageCover')?.setValue(file);
      const reader = new FileReader();
      reader.onload = () => {
        this.imageCover = reader.result as string;
      };
      reader.readAsDataURL(file);
    }
  }

  onSubmit() {
    if (this.productForm.invalid) return;

    const formValue = this.productForm.value;

    const formData = new FormData();
    formData.append('title', formValue.title);
    formData.append('description', formValue.description);
    formData.append('quantity', formValue.quantity.toString());
    formData.append('price', formValue.price.toString());
    formData.append('category', formValue.category);

    if (formValue.brand) {
      formData.append('brand', formValue.brand);
    }

    // Append imageCover (single file)
    const imageCoverFile = this.productForm.get('imageCover')?.value;
    if (imageCoverFile) {
      formData.append('imageCover', imageCoverFile);
    }

    // Append colors array
    this.colors.value
      .filter((c: string) => c)
      .forEach((color: string) => formData.append('colors[]', color));

    // Append images array (files)
    this.images.value
      .filter((img: File) => img)
      .forEach((file: File) => formData.append('images', file));

    // Append subcategory array
    this.subcategory.value
      .filter((s: string) => s)
      .forEach((sub: string) => formData.append('subcategory', sub));

    this.adminProductService.create(formData).subscribe({
      next: (res) => {
        console.log('Product created:', res);
        this.productForm.reset();
        this.imagePreviews = [];
      },
      error: (err) => {
        console.error('Error creating product:', err);
      },
    });
  }
}
