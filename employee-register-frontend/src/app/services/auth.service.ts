import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { User } from '../types/user';
import { enviroment } from '../../enviroments/enviroment';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  public isAdmin: boolean = false;

  constructor(private http: HttpClient) {}

  userRegistration(data: User) {
    return this.http
      .post(enviroment.baseUrl + `/auth/register`, data)
      .toPromise();
  }

  userLogin(data: User) {
    return this.http.post(enviroment.baseUrl + `/auth/login`, data).toPromise();
  }

  isAuthenticated() {
    let token = localStorage.getItem('accessToken');
    if (token) {
      return true;
    } else {
      return false;
    }
  }
}
