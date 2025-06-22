import { Component } from '@angular/core';
import { FileUploadComponent } from '../../../shared/components/file-upload/file-upload/file-upload.component';

@Component({
  selector: 'app-add-brand',
  imports: [FileUploadComponent],
  templateUrl: './add-brand.component.html',
  styleUrl: './add-brand.component.scss',
})
export class AddBrandComponent {
  OnSubmit() {}
}
