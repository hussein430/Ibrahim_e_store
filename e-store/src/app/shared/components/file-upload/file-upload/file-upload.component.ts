import { Component, ElementRef, EventEmitter, Input, Output, SimpleChanges, ViewChild } from '@angular/core';
import { ReactiveFormsModule, FormControl } from '@angular/forms';

@Component({
  standalone: true,
  selector: 'app-file-upload',
  imports: [ReactiveFormsModule],
  templateUrl: './file-upload.component.html',
  styleUrl: './file-upload.component.scss',
})
export class FileUploadComponent {
  @Output() fileSelected = new EventEmitter<File>();
  fileControl = new FormControl<File | null>(null);
  previewUrl: string | null = null;
  @Input() reset = false;
@ViewChild('fileInput') fileInput!: ElementRef;

  ngOnChanges(changes: SimpleChanges) {
    if (changes['reset']?.currentValue === true) {
      this.clearFile();
    }
  }

  clearFile() {
    this.previewUrl = null;
    const fileInput = this.fileInput.nativeElement as HTMLInputElement;
    if (fileInput) {
      fileInput.value = '';
    }
  }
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
