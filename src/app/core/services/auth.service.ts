import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { tap } from 'rxjs/operators';
import { SessionService } from './session.service';
import { User } from '../../shared/models';

export interface LoginCredentials {
  username: string;
  password: string;
}

export interface LoginResponse {
  id: string;
  user: User;
}

@Injectable({ providedIn: 'root' })
export class AuthService {
  constructor(private http: HttpClient, private session: SessionService) {}

  login(credentials: LoginCredentials): Observable<LoginResponse> {
    return this.http.post<LoginResponse>('login', credentials).pipe(
      tap(res => {
        if (res.user) {
          this.session.create(res.user);
        }
      })
    );
  }

  logout(): Observable<any> {
    return this.http.post('logout', {}).pipe(
      tap(() => this.session.destroy())
    );
  }

  register(entity: any): Observable<any> {
    return this.http.post('register', entity);
  }

  isAuthenticated(): boolean {
    return this.session.currentUser !== null;
  }

  isAuthorized(authorizedRoles: string | string[]): boolean {
    if (!Array.isArray(authorizedRoles)) {
      authorizedRoles = [authorizedRoles];
    }
    if (!this.isAuthenticated()) return false;
    const user = this.session.currentUser;
    if (!user) return false;
    return (user.group.roles ?? []).some(r => (authorizedRoles as string[]).includes(r.name));
  }

  get currentUser(): User | null {
    return this.session.currentUser;
  }
}
