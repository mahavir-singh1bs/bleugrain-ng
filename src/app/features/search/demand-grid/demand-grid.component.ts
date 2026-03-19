import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Demand, PagedResponse } from '../../../shared/models';

@Component({
  selector: 'app-demand-grid-search',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  template: `
    <div class="container-fluid mt-4">
      <div class="row align-items-center mb-3">
        <div class="col-md-6">
          <h5 class="mb-0"><i class="bi bi-list-task me-2 text-warning"></i>
            Demands<span class="text-muted fw-normal" *ngIf="keyword"> — "{{ keyword }}"</span>
          </h5>
        </div>
        <div class="col-md-6">
          <div class="input-group justify-content-md-end" style="max-width:300px;margin-left:auto">
            <input type="text" class="form-control" placeholder="Search demands..." [(ngModel)]="keyword" (keyup.enter)="load()">
            <button class="btn btn-warning" (click)="load()"><i class="bi bi-search"></i></button>
          </div>
        </div>
      </div>
      <div *ngIf="loading" class="text-center py-5"><div class="spinner-border text-warning"></div></div>
      <div class="row g-3" *ngIf="!loading">
        <div class="col-sm-6 col-md-4 col-lg-3" *ngFor="let d of demands">
          <div class="card card-hover h-100 border-0 shadow-sm">
            <div class="card-body">
              <span class="badge bg-secondary small mb-1">{{ d.category?.name }}</span>
              <h6 class="card-title mb-1">{{ d.name }}</h6>
              <p class="small text-muted mb-1">Need: {{ d.quantity?.quantity }} {{ d.quantity?.unit }}</p>
              <p class="fw-bold text-warning mb-1">Max ₹{{ d.latestPrice?.maxPrice | number }}</p>
              <p class="small text-muted mb-0">By {{ d.owner?.firstName }} {{ d.owner?.lastName }}</p>
            </div>
          </div>
        </div>
        <div class="col-12" *ngIf="demands.length === 0">
          <div class="empty-state"><i class="bi bi-list-task"></i>No demands found.</div>
        </div>
      </div>
    </div>
  `
})
export class DemandGridSearchComponent implements OnInit {
  demands: Demand[] = [];
  keyword = '';
  loading = false;
  pageNumber = 0;
  pageSize = 12;

  constructor(private route: ActivatedRoute, private http: HttpClient) {}

  ngOnInit(): void {
    this.route.params.subscribe(p => {
      if (p['keywords']) this.keyword = p['keywords'] === 'all' ? '' : p['keywords'];
      this.load();
    });
  }

  load(): void {
    this.loading = true;
    let params = new HttpParams().set('page', this.pageNumber).set('pageSize', this.pageSize);
    if (this.keyword) params = params.set('keyword', this.keyword);
    this.http.get<PagedResponse<Demand>>('demands/all', { params }).subscribe({
      next: res => { this.demands = res.data || []; this.loading = false; },
      error: () => { this.loading = false; }
    });
  }
}
