import { Component, OnInit } from '@angular/core';
import { Router, NavigationEnd } from '@angular/router';
import { ServiceService } from 'src/app/service.service';

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.css']
})
export class NavbarComponent implements OnInit {
  pageTitle = 'Dashboard';
  profileImage = '';

  constructor(private router: Router, private authService: ServiceService) { }

  ngOnInit(): void {
    this.authService.pageTitle$.subscribe(title => {
      this.pageTitle = title;
    });

    this.authService.currentUser$.subscribe(user => {
      if (user) {
        this.profileImage = user.image;
      }
    });
  }



  private updateTitle(url: string): void {
    if (url.includes('/dashboard')) this.pageTitle = 'Dashboard';
    else if (url.includes('/users')) this.pageTitle = 'User Page';
    else if (url.includes('/products')) this.pageTitle = 'Product Page';
    else if (url.includes('/profile')) this.pageTitle = 'Profile';
    else this.pageTitle = '';
  }
}
