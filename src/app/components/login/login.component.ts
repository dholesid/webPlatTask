import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { ServiceService } from 'src/app/service.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css'],
})
export class LoginComponent {
  loginForm: FormGroup;
  isLoading = false;

  constructor(
    private fb: FormBuilder,
    private authService: ServiceService,
    private router: Router
  ) {
    this.loginForm = this.fb.group({
      username: ['emilys', Validators.required],
      password: ['emilyspass', Validators.required],
    });
  }

  onLogin() {
    if (this.loginForm.invalid) {
      Swal.fire({
        icon: 'warning',
        title: 'Validation',
        text: 'Please enter username and password',
        confirmButtonColor: '#3085d6',
      });
      return;
    }

    const { username, password } = this.loginForm.value;
    this.isLoading = true;

    this.authService.login(username, password).subscribe({
      next: (res: any) => {
        const token = res?.accessToken;

        if (token) {
          // Save token
          localStorage.setItem('token', token);

          this.router.navigate(['/profile']);
        } else {
          Swal.fire({
            icon: 'error',
            title: 'Error',
            text: 'No token received. Please try again.',
            confirmButtonColor: '#d33',
          });
        }

        this.isLoading = false;
      },
      error: () => {
        Swal.fire({
          icon: 'error',
          title: 'Login Failed',
          text: 'Invalid username or password',
          confirmButtonColor: '#d33',
        });
        this.isLoading = false;
      },
    });
  }
}
