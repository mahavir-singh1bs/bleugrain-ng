import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatDividerModule } from '@angular/material/divider';
import { MatChipsModule } from '@angular/material/chips';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Product } from '../../../shared/models';

@Component({
  selector: 'app-search-product-detail',
  standalone: true,
  imports: [
    CommonModule, RouterModule,
    MatCardModule, MatButtonModule, MatIconModule,
    MatDividerModule, MatChipsModule, MatProgressSpinnerModule
  ],
  templateUrl: './product-detail.component.html'
})
export class SearchProductDetailComponent implements OnInit {
  product: Product | null = null;
  loading = true;
  error = '';

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private http: HttpClient,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit(): void {
    this.route.queryParams.subscribe(params => {
      const uniqueId = params['uniqueId'];
      if (uniqueId) {
        this.http.get<Product>(`products/data/${uniqueId}`).subscribe({
          next: p => { this.product = p; this.loading = false; },
          error: () => { this.error = 'Product not found.'; this.loading = false; }
        });
      } else {
        this.error = 'No product specified.';
        this.loading = false;
      }
    });
  }

  addToCart(): void {
    if (!this.product) return;
    this.http.post('graincart/', { productId: this.product.id, quantity: 1 }).subscribe({
      next: () => this.snackBar.open('Added to cart', '', { panelClass: 'snack-success' }),
      error: () => this.snackBar.open('Failed to add to cart', '', { panelClass: 'snack-error' })
    });
  }

  addToWishlist(): void {
    if (!this.product) return;
    this.http.post('wishlist/', { productId: this.product.id }).subscribe({
      next: () => this.snackBar.open('Added to wishlist', '', { panelClass: 'snack-success' }),
      error: () => this.snackBar.open('Failed to add to wishlist', '', { panelClass: 'snack-error' })
    });
  }

  getImageUrl(): string {
    return this.product?.defaultImage?.filepath || 'assets/img/farming/DSCN0393.JPG';
  }

  goBack(): void {
    this.router.navigate(['/search/grid/product/all']);
  }
}
