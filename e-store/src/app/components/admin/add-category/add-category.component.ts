import { Component, inject } from '@angular/core';
import { AdminCategoryService } from '../../../core/services/admin/admin-category.service';
import {
  FormBuilder,
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { ICategoryReq } from '../../../core/types/category';
import { FileUploadComponent } from '../../../shared/components/file-upload/file-upload/file-upload.component';
import { ApiService } from '../../../shared/services/api.service';
import { CategoryService } from '../../../core/services/brand/category.service';

@Component({
  selector: 'app-add-category',
  imports: [FileUploadComponent, ReactiveFormsModule],
  templateUrl: './add-category.component.html',
  styleUrl: './add-category.component.scss',
  providers: [ApiService, CategoryService, AdminCategoryService],
})
export class AddCategoryComponent {
  selectedFile: File | null = null;
  resetImage = false;

  private readonly adminBrandService = inject(AdminCategoryService);
  private _formBuilder = inject(FormBuilder);
  categoryForm!: FormGroup<{
    name: FormControl<string>;
    image: FormControl<string | null>;
  }>;
  private createForm(): FormGroup {
    return this._formBuilder.group({
      name: ['', Validators.required],
      image: [null],
    });
  }
  onFileSelected(file: File) {
    this.selectedFile = file;
    this.categoryForm.patchValue({ image: file.name });
  }
  ngOnInit(): void {
    this.categoryForm = this.createForm();
  }
  onSubmit() {
    if (this.categoryForm.invalid) return;

    if (!this.selectedFile) {
      console.error('No file selected!');
      return;
    }

    const formData = new FormData();
    formData.append('name', this.categoryForm.value.name ?? '');
    formData.append('image', this.selectedFile, this.selectedFile.name);

    this.adminBrandService.create(formData).subscribe({
      next: (response) => {
        console.log('brand posted successfully:', response);
        this.categoryForm.reset();
        this.selectedFile = null;
        this.resetImage = true;
      },
      error: (error) => {
        console.log('there is error in creating category:', error);
      },
    });
  }
}
