import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { Login } from '../models/login';

interface AuthUser {
  nombreUsuario: string;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private users = [
    { nombreUsuario: 'user1', contrasenia: '1234',},
    { nombreUsuario: 'user2', contrasenia: '1234',}
  ];
  
  private tokenKey = 'auth_token';
  private userKey = 'auth_user';

  constructor(private router: Router) { }

    login(credentials: Login): boolean {
    const user = this.users.find(
      u =>
        u.nombreUsuario === credentials.nombreUsuario &&
        u.contrasenia === credentials.contrasenia
    );

    if (!user) return false;

    // 🔐 token simulado
    const mockToken = crypto.randomUUID();

    const authUser: AuthUser = {
      nombreUsuario: user.nombreUsuario
    };

    localStorage.setItem(this.tokenKey, mockToken);
    localStorage.setItem(this.userKey, JSON.stringify(authUser));

    return true;
  }

  getUser(): AuthUser | null {
    const user = localStorage.getItem(this.userKey);
    return user ? JSON.parse(user) : null;
  }

  isAuthenticated(): boolean {
    return !!localStorage.getItem(this.tokenKey);
  }

  logout(): void {
    localStorage.removeItem(this.tokenKey);
    localStorage.removeItem(this.userKey);
    this.router.navigate(['/login']);
  }
}