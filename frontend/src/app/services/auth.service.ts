import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';
import { User } from '../models/user';
import { Observable, BehaviorSubject, tap } from 'rxjs';
import { Router } from '@angular/router';
import { LocalstorageService } from './localstorage.service';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private apiURLUsers = environment.apiUrl + 'users';
  private _isLoggedIn$ = new BehaviorSubject<boolean>(false);
  isLoggedIn$ = this._isLoggedIn$.asObservable();

  constructor(
    private http: HttpClient,
    private router: Router,
    private localstorageService: LocalstorageService
  ) {
    this._isLoggedIn$.next(this.localstorageService.isValidToken());
  }

  login(email: string, password: string): Observable<{user: string, token: string}> {
    return this.http.post<{user: string, token: string}>(`${this.apiURLUsers}/login`, { email, password }).pipe(
      tap(res => {
        this.localstorageService.setToken(res.token);
        this._isLoggedIn$.next(true);
      })
    );
  }

  register(user: User): Observable<User> {
    return this.http.post<User>(`${this.apiURLUsers}/register`, user);
  }

  logout() {
    this.localstorageService.removeToken();
    this._isLoggedIn$.next(false);
    this.router.navigate(['/login']);
  }
}
