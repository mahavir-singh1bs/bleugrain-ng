import { Directive, OnInit } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { NgxSpinnerService } from 'ngx-spinner';
import { PagedResponse } from './models';

@Directive()
export abstract class BaseListComponent<T> implements OnInit {
  items: T[] = [];
  pageNumber = 0;
  pageSize = 10;
  totalPage = 0;
  pages: number[] = [];
  keyword = '';
  sortField = 'id';
  sortDirection = 'asc';
  loading = false;

  abstract get apiUrl(): string;
  abstract get entityKey(): string;

  constructor(protected http: HttpClient, protected spinner: NgxSpinnerService) {}

  ngOnInit(): void {
    this.loadData();
  }

  loadData(): void {
    this.loading = true;
    this.spinner.show();
    let params = new HttpParams()
      .set('page', this.pageNumber)
      .set('pageSize', this.pageSize)
      .set('sortFields', this.sortField)
      .set('direction', this.sortDirection);

    if (this.keyword) params = params.set('keyword', this.keyword);

    this.http.get<PagedResponse<T>>(this.apiUrl, { params }).subscribe({
      next: res => {
        this.items = res.data || [];
        this.totalPage = Math.ceil((res.recordsTotal || 0) / this.pageSize);
        this.pages = Array.from({ length: this.totalPage }, (_, i) => i + 1);
        this.loading = false;
        this.spinner.hide();
      },
      error: () => {
        this.loading = false;
        this.spinner.hide();
      }
    });
  }

  prevPage(): void {
    if (this.pageNumber > 0) {
      this.pageNumber--;
      this.loadData();
    }
  }

  nextPage(): void {
    if (this.pageNumber + 1 < this.totalPage) {
      this.pageNumber++;
      this.loadData();
    }
  }

  moveTo(page: number): void {
    this.pageNumber = page - 1;
    this.loadData();
  }

  searchByKeyword(): void {
    this.pageNumber = 0;
    this.loadData();
  }

  sortBy(field: string): void {
    if (this.sortField === field) {
      this.sortDirection = this.sortDirection === 'asc' ? 'desc' : 'asc';
    } else {
      this.sortField = field;
      this.sortDirection = 'asc';
    }
    this.pageNumber = 0;
    this.loadData();
  }
}
