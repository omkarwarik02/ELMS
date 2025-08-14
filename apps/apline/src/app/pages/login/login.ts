import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common'; // Import CommonModule to use ngIf for loading state
import { CardModule } from 'primeng/card';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { PasswordModule } from 'primeng/password';
import { ToastModule } from 'primeng/toast';
import { MessageModule } from 'primeng/message';
import { MessageService } from 'primeng/api';
import { EmployeeService } from '../../services/employee/employeeService';
import {
  LoginModel,
  LoginResponse,
} from '../../model/employee.model/employee.model';
import { Router } from '@angular/router';
import { TabsModule } from 'primeng/tabs';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [
    CommonModule, // Added to use *ngIf
    CardModule,
    ButtonModule,
    InputTextModule,
    ReactiveFormsModule,
    ToastModule,
    MessageModule,
    PasswordModule,
    TabsModule
  ],
  templateUrl: './login.html',
  styleUrl: './login.scss',
  providers: [MessageService], // EmployeeService should be provided in root
})
export class Login {
  private fb = inject(FormBuilder);
  private messageService = inject(MessageService);
  private employeeService = inject(EmployeeService);
  private router = inject(Router);

  loginForm: FormGroup;
  formSubmitted = false;
  loading = false; // Add a loading state

  constructor() {
    this.loginForm = this.fb.group({
      emailId: ['', [Validators.required, Validators.email]],
      password: ['', Validators.required],
    });
  }

  onSubmit() {
    this.formSubmitted = true;
    if (this.loginForm.invalid) {
      this.messageService.add({
        severity: 'warn',
        summary: 'Validation Error',
        detail: 'Please fill in all required fields correctly.',
      });
      return;
    }

    this.loading = true; // Start loading state

    const formValue = this.loginForm.value;
    
    // Do not store sensitive login credentials in local storage
    // localStorage.setItem('leaveUser', JSON.stringify(formValue));

    this.employeeService.onLogin(formValue).subscribe({
      next: (res: LoginResponse) => {
        this.loading = false; // Stop loading state

        if (res.result && res.data && res.data.employeeId) {
          // Store only the employeeId for identification
          localStorage.setItem('employeeId', res.data.employeeId.toString());

          this.messageService.add({
            severity: 'success',
            summary: 'Login Successful',
            detail: `Welcome ${res.data.employeeName || 'User'}!`,
          });

          // Wait a moment for the toast to show, then navigate
          setTimeout(() => {
            this.router.navigateByUrl('/dashboard');
            this.loginForm.reset();
            this.formSubmitted = false;
          }, 1000);
          
        } else {
          this.messageService.add({
            severity: 'error',
            summary: 'Login Failed',
            detail: res.message || 'Invalid credentials.',
          });
        }
      },
      error: (err) => {
        this.loading = false; // Stop loading state on error
        this.messageService.add({
          severity: 'error',
          summary: 'Server Error',
          detail: err.error?.Message || 'Unable to connect to the server.',
        });
      },
    });
  }

  isInvalid(controlName: string): boolean | undefined {
    const control = this.loginForm.get(controlName);
    return control?.invalid && (control?.touched || this.formSubmitted);
  }
}