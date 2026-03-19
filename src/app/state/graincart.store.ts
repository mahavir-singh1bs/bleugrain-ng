import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { HttpClient } from '@angular/common/http';
import { tap } from 'rxjs/operators';
import { GrainCart } from '../shared/models';
import { map } from 'rxjs/operators';

@Injectable({ providedIn: 'root' })
export class GrainCartStore {
  private _cart$ = new BehaviorSubject<GrainCart>({ products: [], items: [], totalItems: 0 });

  readonly cart$: Observable<GrainCart> = this._cart$.asObservable();
  readonly itemCount$ = this._cart$.pipe(map(c => c?.totalItems ?? 0));

  constructor(private http: HttpClient) {}

  setCart(cart: GrainCart): void {
    this._cart$.next(cart);
  }

  get cart(): GrainCart {
    return this._cart$.getValue();
  }

  refresh(): Observable<GrainCart> {
    return this.http.get<GrainCart>('graincart/').pipe(
      tap(cart => this._cart$.next(cart))
    );
  }
}
