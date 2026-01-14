import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';



@Injectable({
  providedIn: 'root'
})
export class ServiceService {

  private apiUrl = 'http://localhost:8080/login';


  constructor(private http: HttpClient) { }

  /*** AUTHENTICATION ***/
  Rech(credentials: any) {
    return this.http.post<any>(`${this.apiUrl}/auth`, credentials);
  }

  setToken(token: string): void {
    const encodedToken = btoa(token);
    const obfuscatedToken = this.obfuscate(encodedToken);
    sessionStorage.setItem('token', obfuscatedToken);
  }

  private obfuscate(token: string): string {
    return token.split('').reverse().join('');
  }

  private deobfuscate(token: string): string {
    return token.split('').reverse().join('');
  }

  getToken(): string | null {
    const token = sessionStorage.getItem('token');
    if (token) {
      const deobfuscatedToken = this.deobfuscate(token);
      const decodedToken = atob(deobfuscatedToken);
      return decodedToken;
    }
    return null;
  }

  getUserEmail(): string | null {
    const token = this.getToken();
    if (!token) return null;
    const payloadBase64 = token.split('.')[1];
    const payload = JSON.parse(atob(payloadBase64));
    return payload.sub; // JWT subject = email
  }
signup(data: any) {
  return this.http.post(`${this.apiUrl}/signup`, data);
}
 
}

