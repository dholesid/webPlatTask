import { Injectable } from '@angular/core';
import { CanActivate, Router } from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class AuthGuard implements CanActivate {

  constructor(private router: Router) {}

  canActivate(): boolean {
    // Get token from localStorage
    const token = localStorage.getItem('token');

    // Check if token exists and is not just empty spaces
    if (token && token.trim() !== '') {
      return true; // ✅ User is authenticated → allow access
    } else {
      // ❌ No token → redirect to login
      this.router.navigate(['/login']);
      return false;
    }
  }
}
