import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ServiceService } from 'src/app/service.service';

@Component({
  selector: 'app-profile',
  templateUrl: './profile.component.html',
  styleUrls: ['./profile.component.css']
})
export class ProfileComponent implements OnInit {
  user: any = null;
  isLoading = true;

  constructor(private authService: ServiceService, private router: Router) {}

  ngOnInit(): void {
    // const token = localStorage.getItem('token');

    // if (!token) {
    //   this.router.navigate(['/login']);
    //   return;
    // }

   
    const storedUser = this.authService.getUser();
    if (storedUser) {
      this.user = storedUser;
      this.isLoading = false;
      return;
    }

  
    this.authService.getProfile().subscribe({
      next: (res: any) => {
        console.log('Profile Response:', res);
        this.user = res;

        this.authService.setUser(res);

        this.isLoading = false;
      },
      error: (err) => {
        console.error('Profile Error:', err);
        this.isLoading = false;
        this.router.navigate(['/login']);
      }
    });
  }

  logout(): void {

    localStorage.removeItem('token');
    this.authService.setUser(null);

    this.router.navigate(['/login']);
  }
}
