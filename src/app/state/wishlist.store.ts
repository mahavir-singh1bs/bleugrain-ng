import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { HttpClient } from '@angular/common/http';
import { tap } from 'rxjs/operators';
import { Wishlist } from '../shared/models';
import { map } from 'rxjs/operators';

@Injectable({ providedIn: 'root' })
export class WishlistStore {
  private _wishlist$ = new BehaviorSubject<Wishlist>({ products: [], demands: [], totalItems: 0 });

  readonly wishlist$: Observable<Wishlist> = this._wishlist$.asObservable();
  readonly itemCount$ = this._wishlist$.pipe(map(w => w?.totalItems ?? 0));

  constructor(private http: HttpClient) {}

  setWishlist(w: Wishlist): void {
    this._wishlist$.next(w);
  }

  refresh(): Observable<Wishlist> {
    return this.http.get<Wishlist>('wishlist/').pipe(
      tap(w => this._wishlist$.next(w))
    );
  }
}
