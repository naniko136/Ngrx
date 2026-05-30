import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { AuthResponseData, ILoginRequest, IRegisterRequest } from '../models/all-products';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private http = inject(HttpClient);
  private apiUrl = 'https://api.everrest.educata.dev/auth';

  signIn(email: string, password: string) {
    return this.http.post<AuthResponseData>(`${this.apiUrl}/sign_in`, { email, password });
  }

  formatUserData(data: AuthResponseData) {
    const formattedUser = { access_token: data.access_token, refresh_token: data.refresh_token };
    return formattedUser;
  }

  register(data: IRegisterRequest) {
    return this.http.post(`${this.apiUrl}/sign_up`, data);
  }
}
