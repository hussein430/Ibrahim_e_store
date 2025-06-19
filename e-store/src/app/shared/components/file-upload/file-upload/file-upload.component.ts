import { Component, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormControl } from '@angular/forms';
import { Image } from 'primeng/image';

@Component({
  standalone: true,
  selector: 'app-file-upload',
  imports: [CommonModule, ReactiveFormsModule,Image],
  templateUrl: './file-upload.component.html',
  styleUrl: './file-upload.component.scss',
})
export class FileUploadComponent {
  @Output() fileSelected = new EventEmitter<File>();
  fileControl = new FormControl<File | null>(null);
  previewUrl: string | null = null;

  triggerFileInput() {
    const input =
      document.querySelector<HTMLInputElement>('input[type="file"]');
    input?.click();
  }

  onFileChange(event: Event) {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];

    if (file) {
      this.fileControl.setValue(file);
      this.fileSelected.emit(file);

      const reader = new FileReader();
      reader.onload = () => {
        this.previewUrl = reader.result as string;
      };
      reader.readAsDataURL(file);
    }
  }
}
