import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { MatListModule } from '@angular/material/list';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatDividerModule } from '@angular/material/divider';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatSnackBar } from '@angular/material/snack-bar';
import { GrainCart, GrainCartItem } from '../../../shared/models';
import { GrainCartStore } from '../../../state/graincart.store';

@Component({
  selector: 'app-checkout',
  standalone: true,
  imports: [
    CommonModule, RouterModule,
    MatListModule, MatCardModule, MatButtonModule,
    MatIconModule, MatDividerModule, MatProgressSpinnerModule, MatTooltipModule
  ],
  templateUrl: './checkout.component.html',
  styleUrl: './checkout.component.scss'
})
export class CheckoutComponent implements OnInit {
  cart: GrainCart = { products: [], items: [], totalItems: 0 };
  loading = true;

  constructor(
    private cartStore: GrainCartStore,
    private http: HttpClient,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit(): void {
    this.cartStore.refresh().subscribe({
      next: cart => { this.cart = cart; this.loading = false; },
      error: () => { this.loading = false; }
    });
  }

  removeItem(item: GrainCartItem): void {
    this.http.delete(`graincart/${item.id}`).subscribe({
      next: () => {
        this.snackBar.open('Item removed', '', { panelClass: 'snack-success' });
        this.cartStore.refresh().subscribe(cart => this.cart = cart);
      },
      error: () => this.snackBar.open('Failed to remove item', '', { panelClass: 'snack-error' })
    });
  }

  getTotal(): number {
    return this.cart.items?.reduce((sum, item) =>
      sum + (item.product?.latestPrice?.price || 0) * item.quantity, 0) || 0;
  }

  getImageUrl(item: GrainCartItem): string {
    return item.product?.defaultImage?.filepath || item.defaultImage?.filepath || 'assets/img/farming/DSCN0393.JPG';
  }
}
