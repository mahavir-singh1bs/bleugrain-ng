import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatListModule } from '@angular/material/list';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatDividerModule } from '@angular/material/divider';
import { MatChipsModule } from '@angular/material/chips';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Wishlist, Product, Demand } from '../../../shared/models';
import { WishlistStore } from '../../../state/wishlist.store';

@Component({
  selector: 'app-wishlist',
  standalone: true,
  imports: [
    CommonModule, RouterModule,
    MatCardModule, MatButtonModule, MatIconModule,
    MatListModule, MatProgressSpinnerModule, MatDividerModule, MatChipsModule, MatTooltipModule
  ],
  templateUrl: './wishlist.component.html',
  styleUrl: './wishlist.component.scss'
})
export class WishlistComponent implements OnInit {
  wishlist: Wishlist = { products: [], demands: [], totalItems: 0 };
  loading = true;

  constructor(
    private wishlistStore: WishlistStore,
    private http: HttpClient,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit(): void {
    this.wishlistStore.refresh().subscribe({
      next: wl => { this.wishlist = wl; this.loading = false; },
      error: () => { this.loading = false; }
    });
  }

  removeProduct(p: Product): void {
    this.http.delete(`wishlist/product/${p.id}`).subscribe({
      next: () => {
        this.snackBar.open('Removed from wishlist', '', { panelClass: 'snack-success' });
        this.wishlistStore.refresh().subscribe(wl => this.wishlist = wl);
      }
    });
  }

  addToCart(p: Product): void {
    this.http.post('graincart/', { productId: p.id, quantity: 1 }).subscribe({
      next: () => this.snackBar.open('Added to cart', '', { panelClass: 'snack-success' }),
      error: () => this.snackBar.open('Failed to add to cart', '', { panelClass: 'snack-error' })
    });
  }

  getImageUrl(p: Product): string {
    return p.defaultImage?.filepath || 'assets/img/farming/DSCN0393.JPG';
  }
}
