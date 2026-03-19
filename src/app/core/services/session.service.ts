import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { tap, catchError } from 'rxjs/operators';
import { User } from '../../shared/models';

@Injectable({ providedIn: 'root' })
export class SessionService {
  private _currentUser: User | null = null;

  constructor(private http: HttpClient) {}

  create(user: User): void {
    this._currentUser = user;
  }

  destroy(): void {
    this._currentUser = null;
  }

  get currentUser(): User | null {
    return this._currentUser;
  }

  getCurrentUser(): Observable<User | null> {
    if (this._currentUser) {
      return of(this._currentUser);
    }
    return this.http.get<User>('currentUser').pipe(
      tap(user => { this._currentUser = user; }),
      catchError(() => of(null))
    );
  }
}
