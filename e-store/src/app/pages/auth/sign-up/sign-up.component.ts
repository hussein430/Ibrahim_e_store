import { Component, inject } from '@angular/core';
import {
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { ButtonModule } from 'primeng/button';
import { DividerModule } from 'primeng/divider';
import { InputTextModule } from 'primeng/inputtext';
import { ApiService } from '../../../shared/services/api.service';
import { Router } from '@angular/router';
import { SignUpService } from '../../../core/services/auth/sign-up.service';
import { ISignUp } from '../../../core/types/sign-up';

@Component({
  selector: 'app-sign-up',
  imports: [DividerModule, ButtonModule, InputTextModule, ReactiveFormsModule],
  templateUrl: './sign-up.component.html',
  styleUrl: './sign-up.component.scss',
  providers: [ApiService, SignUpService],
})
export class SignUpComponent {
  private readonly _router = inject(Router);
  private readonly signUpService = inject(SignUpService);
  signupForm!: FormGroup<{
    name: FormControl<string>;
    email: FormControl<string>;
    password: FormControl<string>;
    passwordConfirm: FormControl<string>;
    phone: FormControl<number>;
  }>;
  ngOnInit(): void {
    this.signupForm = new FormGroup({
      name: new FormControl('', {
        nonNullable: true,
        validators: [Validators.required],
      }),
      email: new FormControl('', {
        nonNullable: true,
        validators: [Validators.required, Validators.email],
      }),

      password: new FormControl('', {
        nonNullable: true,
        validators: [Validators.required],
      }),
      passwordConfirm: new FormControl('', {
        nonNullable: true,
        validators: [Validators.required],
      }),
      phone: new FormControl(0, {
        nonNullable: true,
        validators: [Validators.required],
      }),
    });
    this.signupForm.setValidators(() => {
      const password = this.signupForm.get('password')?.value;
      const passwordConfirm = this.signupForm.get('passwordConfirm')?.value;
      return password === passwordConfirm ? null : { passwordMismatch: true };
    });
  }
  OnSubmit() {
    if (this.signupForm.invalid) {
      return;
    }
    console.log(this.signupForm.value);
    const user: ISignUp = {
      name: this.signupForm.value.name!,
      email: this.signupForm.value.email!,
      password: this.signupForm.value.password!,
      passwordConfirm: this.signupForm.value.passwordConfirm!,
      phone: this.signupForm.value.phone!,
    };
    this.signUpService.signUp(user);
  }
  OnSignIn() {
    this._router.navigate(['auth', 'sign-in']);
  }
}
