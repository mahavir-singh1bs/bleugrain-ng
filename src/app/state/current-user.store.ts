import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { User } from '../shared/models';

@Injectable({ providedIn: 'root' })
export class CurrentUserStore {
  private _user$ = new BehaviorSubject<User | null>(null);

  readonly user$: Observable<User | null> = this._user$.asObservable();
  readonly isAuthenticated$ = this.user$.pipe(map(u => u !== null));
  readonly cartCount$ = new BehaviorSubject<number>(0);

  setUser(user: User | null): void {
    this._user$.next(user);
  }

  get user(): User | null {
    return this._user$.getValue();
  }

  isAuthorized(roles: string | string[]): boolean {
    if (!Array.isArray(roles)) roles = [roles];
    const user = this._user$.getValue();
    if (!user) return false;
    return (user.group.roles ?? []).some(r => (roles as string[]).includes(r.name));
  }
}
