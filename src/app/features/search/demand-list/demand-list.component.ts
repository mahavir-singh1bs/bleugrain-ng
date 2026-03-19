import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Demand, PagedResponse } from '../../../shared/models';

@Component({
  selector: 'app-demand-list-search',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  template: `
    <div class="container-fluid mt-4">
      <h5 class="mb-3"><i class="bi bi-list-task me-2 text-warning"></i>Demands</h5>
      <div *ngIf="loading" class="text-center py-5"><div class="spinner-border text-warning"></div></div>
      <div class="card border-0 shadow-sm" *ngIf="!loading">
        <table class="table table-hover mb-0">
          <thead class="table-light">
            <tr><th>Name</th><th>Quantity</th><th>Max Price</th><th>Buyer</th><th>Category</th></tr>
          </thead>
          <tbody>
            <tr *ngFor="let d of demands">
              <td class="fw-medium">{{ d.name }}</td>
              <td>{{ d.quantity?.quantity }} {{ d.quantity?.unit }}</td>
              <td class="fw-bold text-warning">&#8377;{{ d.latestPrice?.maxPrice | number }}</td>
              <td>{{ d.owner?.firstName }} {{ d.owner?.lastName }}</td>
              <td><span class="badge bg-secondary">{{ d.category?.name }}</span></td>
            </tr>
            <tr *ngIf="demands.length === 0">
              <td colspan="5" class="text-center text-muted py-4">No demands found.</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  `
})
export class DemandListSearchComponent implements OnInit {
  demands: Demand[] = [];
  keyword = '';
  loading = false;

  constructor(private route: ActivatedRoute, private http: HttpClient) {}

  ngOnInit(): void {
    this.route.params.subscribe(p => {
      if (p['keywords']) this.keyword = p['keywords'] === 'all' ? '' : p['keywords'];
      this.load();
    });
  }

  load(): void {
    this.loading = true;
    let params = new HttpParams().set('page', 0).set('pageSize', 20);
    if (this.keyword) params = params.set('keyword', this.keyword);
    this.http.get<PagedResponse<Demand>>('demands/all', { params }).subscribe({
      next: res => { this.demands = res.data || []; this.loading = false; },
      error: () => { this.loading = false; }
    });
  }
}
