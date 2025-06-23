import { Component, inject, OnInit } from '@angular/core';
import { FileUploadComponent } from '../../../shared/components/file-upload/file-upload/file-upload.component';
import { AdminBrandService } from '../../../core/services/admin/admin-brand.service';
import {
  FormBuilder,
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { IBrandReq } from '../../../core/types/brand';
import { ApiService } from '../../../shared/services/api.service';
import { BrandService } from '../../../core/services/brand/brand.service';

@Component({
  selector: 'app-add-brand',
  imports: [FileUploadComponent, ReactiveFormsModule],
  templateUrl: './add-brand.component.html',
  styleUrl: './add-brand.component.scss',
  providers: [ApiService, BrandService, AdminBrandService],
})
export class AddBrandComponent implements OnInit {
  selectedFile: File | null = null;
  resetImage = false;

  private readonly adminBrandService = inject(AdminBrandService);
  private _formBuilder = inject(FormBuilder);
  brandForm!: FormGroup<{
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
    this.brandForm.patchValue({ image: file.name });
  }
  ngOnInit(): void {
    this.brandForm = this.createForm();
  }
  onSubmit() {
    if (this.brandForm.invalid) return;

    const brand: IBrandReq = {
      name: this.brandForm.value.name ?? '',
      image: this.selectedFile ? this.selectedFile.name : '',
    };
    this.adminBrandService.create(brand).subscribe({
      next: (response) => {
        console.log('brand posted successfuly :' + response);
        this.brandForm.reset();
        this.selectedFile = null;
        this.resetImage = true;
      },
      error: (error) => {
        console.log('there is error in createing brand :' + error);
      },
    });
  }
}
