import { Component } from '@angular/core';
import { FileUploadComponent } from '../../../shared/components/file-upload/file-upload/file-upload.component';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';

@Component({
  selector: 'app-add-brand',
  imports: [FileUploadComponent, ButtonModule, InputTextModule],
  templateUrl: './add-brand.component.html',
  styleUrl: './add-brand.component.scss',
})
export class AddBrandComponent {
  OnSubmit() {}
}
