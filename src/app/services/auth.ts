import { inject, Injectable } from '@angular/core';
import { Auth, user, signInWithEmailAndPassword, signInWithPopup, signOut, User, UserCredential, createUserWithEmailAndPassword, GoogleAuthProvider } from '@angular/fire/auth';
import { from, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private auth: Auth = inject(Auth);
  public currUser$ = user(this.auth); 

  constructor() {}

  loginWithEmail(email: string, password: string): Observable<UserCredential> {
    return from(signInWithEmailAndPassword(this.auth, email, password));
  }

  register(email: string, password: string): Observable<UserCredential> {
    return from(createUserWithEmailAndPassword(this.auth, email, password));
  }

  loginWithGoogle(): Observable<UserCredential> {
    const provider = new GoogleAuthProvider();
    return from(signInWithPopup(this.auth, provider));
  }

  logout(): Observable<void> {
    return from(signOut(this.auth));
  }

  getErrorMessage(errorCode: string): string {
    switch (errorCode) {
      case 'auth/invalid-email': return 'Invalid email format.';
      case 'auth/user-not-found': return 'No user found with this email.';
      case 'auth/wrong-password': return 'Incorrect password.';
      case 'auth/email-already-in-use': return 'This email is already registered. Try logging in.';
      case 'auth/weak-password': return 'Password is too weak.';
      case 'auth/popup-closed-by-user': return 'Google login popup was closed.';
      case 'auth/cancelled-popup-request': return 'Another login popup was already open.';
      case 'auth/operation-not-allowed': return 'Google sign-in is not enabled.';
      default: return 'An unknown error occurred.';
    }
  }
}
