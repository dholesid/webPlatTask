import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ServiceService {

  private baseUrl = 'https://dummyjson.com/auth';


  private tokenSubject = new BehaviorSubject<string>(localStorage.getItem('token') || '');
  token$ = this.tokenSubject.asObservable();

  private pageTitleSubject = new BehaviorSubject<string>('');
  pageTitle$ = this.pageTitleSubject.asObservable();



  private userSource = new BehaviorSubject<any>(null);
  currentUser$ = this.userSource.asObservable();

  constructor(private http: HttpClient) { }


  setToken(token: string) {
    this.tokenSubject.next(token);
    localStorage.setItem('token', token);
  }

  setUser(user: any) {
    this.userSource.next(user);
  }

  setPageTitle(title: string): void {
    this.pageTitleSubject.next(title);
  }
  
  getUser() {
    return this.userSource.value;
  }


  login(username: string, password: string): Observable<any> {
    return this.http.post(`${this.baseUrl}/login`, { username, password });
  }


  getProfile(): Observable<any> {
    return this.http.get(`${this.baseUrl}/me`);
  }


  getUsers(): Observable<any> {
    return this.http.get(`${this.baseUrl}/users`);
  }

  getProducts(): Observable<any> {
    return this.http.get(`${this.baseUrl}/products`);
  }
}
