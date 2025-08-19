// login.component.ts
import { Component, inject, signal } from '@angular/core';
import { AuthService } from '../../../services/auth';
import { Observable } from 'rxjs';
import { Router, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-login',
  imports: [FormsModule, CommonModule, RouterLink],
  templateUrl: './login.html',
})
export class Login {
  email = '';
  password = '';
  error = signal<string>('');
  currentStep = signal<'email' | 'password'>('email');
  isLoading = signal<boolean>(false);
  
  auth = inject(AuthService);
  router = inject(Router);

  continueWithEmail() {
    if (!this.email || !this.isValidEmail(this.email)) {
      this.error.set('Please enter a valid email address');
      return;
    }
    this.error.set('');
    this.currentStep.set('password');
  }

  goBackToEmail() {
    this.currentStep.set('email');
    this.password = '';
    this.error.set('');
  }

  loginUser() {
    if (!this.password) {
      this.error.set('Please enter your password');
      return;
    }

    this.isLoading.set(true);
    this.error.set('');
    
    this.auth.loginWithEmail(this.email, this.password).subscribe({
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

  loginWithGoogle() {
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