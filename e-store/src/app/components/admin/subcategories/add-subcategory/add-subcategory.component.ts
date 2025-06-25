import { Component, inject } from '@angular/core';
import { AdminSubcategoryService } from '../../../../core/services/admin/admin-subcategory.service';
import {
  FormBuilder,
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { FileUploadComponent } from '../../../../shared/components/file-upload/file-upload/file-upload.component';
import { SubCategoryService } from '../../../../core/services/subcategory/category.service';

@Component({
  selector: 'app-add-subcategory',
  imports: [FileUploadComponent, ReactiveFormsModule],
  templateUrl: './add-subcategory.component.html',
  styleUrl: './add-subcategory.component.scss',
  providers: [AdminSubcategoryService, SubCategoryService],
})
export class AddSubcategoryComponent {
  selectedFile: File | null = null;
  resetImage = false;

  private readonly adminSubcategoryService = inject(AdminSubcategoryService);
  private _formBuilder = inject(FormBuilder);
  subcategoryForm!: FormGroup<{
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
    this.subcategoryForm.patchValue({ image: file.name });
  }
  ngOnInit(): void {
    this.subcategoryForm = this.createForm();
  }
  onSubmit() {
    if (this.subcategoryForm.invalid) return;

    if (!this.selectedFile) {
      console.error('No file selected!');
      return;
    }

    const formData = new FormData();
    formData.append('name', this.subcategoryForm.value.name ?? '');
    formData.append('image', this.selectedFile, this.selectedFile.name);

    this.adminSubcategoryService.create(formData).subscribe({
      next: (response) => {
        console.log('subcategory posted successfully:', response);
        this.subcategoryForm.reset();
        this.selectedFile = null;
        this.resetImage = true;
      },
      error: (error) => {
        console.log('there is error in creating subcategory:', error);
      },
    });
  }
}
