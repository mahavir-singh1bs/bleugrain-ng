import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { HttpClient, HttpParams } from '@angular/common/http';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatTooltipModule } from '@angular/material/tooltip';
import { Order, PagedResponse } from '../../../shared/models';
import { ProfileSidebarComponent } from '../shared/profile-sidebar.component';

@Component({
  selector: 'app-profile-orders',
  standalone: true,
  imports: [
    CommonModule, RouterModule, FormsModule,
    MatIconModule, MatProgressSpinnerModule, MatTooltipModule,
    ProfileSidebarComponent
  ],
  templateUrl: './profile-orders.component.html'
})
export class ProfileOrdersComponent implements OnInit {
  orders: Order[] = [];
  keyword = '';
  loading = false;
  pageNumber = 0;
  pageSize = 10;
  totalPage = 0;
  totalRecords = 0;
  pages: number[] = [];

  statusFilter = '';

  constructor(private http: HttpClient) {}

  ngOnInit(): void { this.load(); }

  load(): void {
    this.loading = true;
    let params = new HttpParams()
      .set('page', this.pageNumber)
      .set('pageSize', this.pageSize);
    if (this.keyword) params = params.set('keyword', this.keyword);

    this.http.get<PagedResponse<Order>>('profile/orders', { params }).subscribe({
      next: res => {
        this.orders = res.data || [];
        this.totalRecords = res.recordsTotal || 0;
        this.totalPage = Math.ceil(this.totalRecords / this.pageSize);
        this.pages = Array.from({ length: this.totalPage }, (_, i) => i + 1);
        this.loading = false;
      },
      error: () => { this.loading = false; }
    });
  }

  search(): void   { this.pageNumber = 0; this.load(); }
  prevPage(): void { if (this.pageNumber > 0) { this.pageNumber--; this.load(); } }
  nextPage(): void { if (this.pageNumber + 1 < this.totalPage) { this.pageNumber++; this.load(); } }
  moveTo(p: number): void { this.pageNumber = p - 1; this.load(); }

  getStatusClass(status?: string): string {
    const s = (status || '').toLowerCase();
    if (['delivered', 'completed', 'approved'].includes(s)) return 'pp-status--delivered';
    if (['pending', 'processing'].includes(s))               return 'pp-status--pending';
    if (['cancelled', 'rejected'].includes(s))               return 'pp-status--cancelled';
    if (['shipped', 'dispatched'].includes(s))               return 'pp-status--shipped';
    return 'pp-status--default';
  }

  get filteredOrders(): Order[] {
    if (!this.statusFilter) return this.orders;
    return this.orders.filter(o => (o.status || '').toLowerCase() === this.statusFilter);
  }

  get rowStart(): number { return this.pageNumber * this.pageSize + 1; }
  get rowEnd(): number   { return Math.min((this.pageNumber + 1) * this.pageSize, this.totalRecords); }
}
