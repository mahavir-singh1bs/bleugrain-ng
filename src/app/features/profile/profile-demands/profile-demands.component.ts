import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { HttpClient, HttpParams } from '@angular/common/http';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { Demand, PagedResponse } from '../../../shared/models';
import { ProfileSidebarComponent } from '../shared/profile-sidebar.component';

@Component({
  selector: 'app-profile-demands',
  standalone: true,
  imports: [
    CommonModule, RouterModule, FormsModule,
    MatIconModule, MatProgressSpinnerModule, MatTooltipModule, MatSnackBarModule,
    ProfileSidebarComponent
  ],
  templateUrl: './profile-demands.component.html'
})
export class ProfileDemandsComponent implements OnInit {
  demands: Demand[] = [];
  keyword = '';
  loading = false;
  pageNumber = 0;
  pageSize = 10;
  totalPage = 0;
  totalRecords = 0;
  pages: number[] = [];

  constructor(private http: HttpClient, private snack: MatSnackBar) {}

  ngOnInit(): void { this.load(); }

  load(): void {
    this.loading = true;
    let params = new HttpParams()
      .set('page', this.pageNumber)
      .set('pageSize', this.pageSize);
    if (this.keyword) params = params.set('keyword', this.keyword);

    this.http.get<PagedResponse<Demand>>('profile/demands', { params }).subscribe({
      next: res => {
        this.demands = res.data || [];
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

  remove(uniqueId: string): void {
    if (!confirm('Are you sure you want to delete this demand?')) return;
    this.http.delete(`demands/${uniqueId}`).subscribe({
      next: () => {
        this.snack.open('Demand deleted.', 'OK', { duration: 3000 });
        this.load();
      },
      error: () => this.snack.open('Failed to delete demand.', 'OK', { duration: 3000 })
    });
  }

  getImageUrl(d: Demand): string {
    return d.defaultImage?.filepath || 'assets/img/farming/DSCN0393.JPG';
  }

  getStatusClass(status?: string): string {
    const s = (status || '').toLowerCase();
    if (['active', 'approved', 'fulfilled'].includes(s)) return 'pp-status--active';
    if (['pending', 'open'].includes(s))                 return 'pp-status--pending';
    if (['cancelled', 'rejected', 'closed'].includes(s)) return 'pp-status--cancelled';
    if (['processing', 'in progress'].includes(s))       return 'pp-status--shipped';
    return 'pp-status--default';
  }
}
