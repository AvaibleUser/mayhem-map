import { AddUser, LoginInfo, Token } from '@/auth/models/user.model';
import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from '@env/environment';

@Injectable({
  providedIn: 'root',
})
export class AuthApi {
  private readonly api = environment.apiUrl;
  private readonly http = inject(HttpClient);

  login(credentials: LoginInfo) {
    return this.http.post<Token>(`${this.api}/auth/login`, credentials);
  }

  register(user: AddUser) {
    return this.http.post<Token>(`${this.api}/auth/register`, user);
  }
}
