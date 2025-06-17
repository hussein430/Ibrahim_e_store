import { Component, inject, OnInit } from '@angular/core';
import { DividerModule } from 'primeng/divider';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import {
  FormGroup,
  FormControl,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { SignInService } from '../../../core/services/auth/sign-in.service';
import { ApiService } from '../../../shared/services/api.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-sign-in',
  imports: [DividerModule, ButtonModule, InputTextModule, ReactiveFormsModule],
  standalone: true,
  templateUrl: './sign-in.component.html',
  styleUrl: './sign-in.component.scss',
  providers: [SignInService, ApiService],
})
export class SignInComponent implements OnInit {
  private readonly _signInService = inject(SignInService);
  private readonly _router = inject(Router);
  signinForm!: FormGroup<{
    email: FormControl<string>;
    password: FormControl<string>;
  }>;
  ngOnInit(): void {
    this.signinForm = new FormGroup({
      email: new FormControl('', {
        nonNullable: true,
        validators: [Validators.required, Validators.email],
      }),
      password: new FormControl('', {
        nonNullable: true,
        validators: [Validators.required],
      }),
    });
  }
  OnSubmit() {
    if (this.signinForm.invalid) {
      return;
    }

    const { email, password } = this.signinForm.value;
    this._signInService.login(email!, password!);
  }
  OnSignUp() {
    this._router.navigate(['auth', 'sign-up']);
  }
}
