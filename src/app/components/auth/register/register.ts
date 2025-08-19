// register.component.ts
import { Component, inject, signal } from '@angular/core';
import { AuthService } from '../../../services/auth';
import { Router, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-register',
  imports: [FormsModule, CommonModule, RouterLink],
  templateUrl: './register.html',
})
export class Register {
  email = '';
  password = '';
  confirmPassword = '';
  firstName = '';
  lastName = '';
  error = signal<string>('');
  currentStep = signal<'details' | 'credentials'>('details');
  isLoading = signal<boolean>(false);
  
  router = inject(Router);
  auth = inject(AuthService);

  continueToCredentials() {
    if (!this.firstName.trim() || !this.lastName.trim() || !this.email || !this.isValidEmail(this.email)) {
      this.error.set('Please fill in all fields with valid information');
      return;
    }
    this.error.set('');
    this.currentStep.set('credentials');
  }

  goBackToDetails() {
    this.currentStep.set('details');
    this.password = '';
    this.confirmPassword = '';
    this.error.set('');
  }

  registerUser() {
    if (!this.password || !this.confirmPassword) {
      this.error.set('Please fill in all password fields');
      return;
    }

    if (this.password.length < 6) {
      this.error.set('Password must be at least 6 characters long');
      return;
    }

    if (this.password !== this.confirmPassword) {
      this.error.set('Passwords do not match');
      return;
    }

    this.isLoading.set(true);
    this.error.set('');
    
    this.auth.register(this.email, this.password).subscribe({
      next: (UserCredential) => {
        this.isLoading.set(false);
        this.router.navigate(['booking']);
      },
      error: (err) => {
        this.isLoading.set(false);
        this.error.set(this.auth.getErrorMessage(err.code));
      }
    });
  }

  registerWithGoogle() {
    this.isLoading.set(true);
    this.error.set('');
    
    this.auth.loginWithGoogle().subscribe({
      next: (UserCredentials) => {
        this.isLoading.set(false);
        this.router.navigate(['booking']);
      },
      error: (err) => {
        this.isLoading.set(false);
        this.error.set(this.auth.getErrorMessage(err.code));
      }
    });
  }

  private isValidEmail(email: string): boolean {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  }
}