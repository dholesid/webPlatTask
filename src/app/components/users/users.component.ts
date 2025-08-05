import { Component, OnInit } from '@angular/core';
import { ServiceService } from 'src/app/service.service';

@Component({
  selector: 'app-users',
  templateUrl: './users.component.html',
  styleUrls: ['./users.component.css']
})
export class UsersComponent implements OnInit {
  users: any[] = [];
  filteredUsers: any[] = [];
  searchTerm = '';

  constructor(private service: ServiceService) {}

  ngOnInit(): void {
    this.loadUsers();
  }

loadUsers() {
  this.service.getUsers().subscribe({
    next: (res) => {
      this.users = res.users;       
      this.filteredUsers = this.users; 
    },
    error: (err) => {
      console.error('Error fetching users', err);
    }
  });
}



  searchUsers() {
    const term = this.searchTerm.toLowerCase();
    this.filteredUsers = this.users.filter(user =>
      `${user.firstName} ${user.lastName}`.toLowerCase().includes(term)
    );
  }
}
