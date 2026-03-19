import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { NgxSpinnerService } from 'ngx-spinner';
import { MatTableModule } from '@angular/material/table';
import { MatPaginatorModule } from '@angular/material/paginator';
import { MatSortModule } from '@angular/material/sort';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatChipsModule } from '@angular/material/chips';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatCardModule } from '@angular/material/card';
import { BaseListComponent } from '../../../shared/base-list.component';
import { Product } from '../../../shared/models';

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [
    CommonModule, FormsModule, RouterModule,
    MatTableModule, MatPaginatorModule, MatSortModule,
    MatFormFieldModule, MatInputModule, MatButtonModule,
    MatIconModule, MatChipsModule, MatProgressSpinnerModule,
    MatTooltipModule, MatCardModule
  ],
  templateUrl: './product-list.component.html'
})
export class ProductListComponent extends BaseListComponent<Product> {
  override get apiUrl() { return 'products/all'; }
  override get entityKey() { return 'products'; }

  displayedColumns = ['image', 'name', 'quantity', 'price', 'owner', 'status', 'dateCreated', 'actions'];

  constructor(http: HttpClient, spinner: NgxSpinnerService) {
    super(http, spinner);
  }

  getImageUrl(product: Product): string {
    return product.defaultImage?.filepath || 'assets/img/farming/DSCN0393.JPG';
  }

  getStatusChipClass(status: string): string {
    const map: Record<string, string> = {
      'ACTIVE': 'chip-active',
      'INACTIVE': 'chip-inactive',
      'SOLD_OUT': 'chip-danger',
      'PENDING': 'chip-pending'
    };
    return map[status] || 'chip-inactive';
  }
}
