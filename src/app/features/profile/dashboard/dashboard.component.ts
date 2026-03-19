import { Component, OnInit, Pipe, PipeTransform } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { Observable } from 'rxjs';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { CurrentUserStore } from '../../../state/current-user.store';
import { DashboardDetails, User } from '../../../shared/models';

/** Converts raw role names like ROLE_COMPANY_ADMIN → Company Admin */
@Pipe({ name: 'roleLabel', standalone: true })
export class RoleLabelPipe implements PipeTransform {
  transform(role: string | undefined): string {
    if (!role) return '';
    return role.replace('ROLE_', '').replace(/_/g, ' ')
      .toLowerCase().replace(/\b\w/g, c => c.toUpperCase());
  }
}

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [
    CommonModule, RouterModule, FormsModule,
    MatIconModule, MatProgressSpinnerModule,
    RoleLabelPipe,
  ],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss'
})
export class DashboardComponent implements OnInit {
  user$: Observable<User | null>;
  dashboard: DashboardDetails = { notes: [], upcomingEvents: [], recentActivities: [], contacts: [] };
  keywords = '';
  loading = true;

  readonly noteColors = ['#fff3cd', '#d1ecf1', '#d4edda', '#f8d7da', '#e2d9f3', '#fde2e4'];

  constructor(
    private http: HttpClient,
    private userStore: CurrentUserStore,
    private router: Router
  ) {
    this.user$ = this.userStore.user$;
  }

  ngOnInit(): void {
    this.http.get<DashboardDetails>('profile/dashboard').subscribe({
      next: res => { this.dashboard = res; this.loading = false; },
      error: () => { this.loading = false; }
    });
  }

  search(): void {
    if (this.keywords.trim()) {
      this.router.navigate(['/search/grid/product', this.keywords]);
    }
  }

  // ── Role helpers ──────────────────────────────────────────────────────────

  isAdmin(user: User): boolean {
    return this.hasAnyRole(user, ['ROLE_ADMIN', 'ROLE_SUPER_ADMIN', 'ROLE_EXECUTIVE']);
  }

  isFarmer(user: User): boolean {
    return this.hasAnyRole(user, ['ROLE_FARMER']) && !this.isAdmin(user) && !this.isCompanyAdmin(user);
  }

  isCompanyAdmin(user: User): boolean {
    return this.hasAnyRole(user, ['ROLE_COMPANY_ADMIN']);
  }

  isAgent(user: User): boolean {
    return this.hasAnyRole(user, ['ROLE_AGENT']);
  }

  isBrokerOrRetailer(user: User): boolean {
    return this.hasAnyRole(user, ['ROLE_BROKER', 'ROLE_RETAILER', 'ROLE_CUSTOMER'])
      && !this.isAdmin(user) && !this.isCompanyAdmin(user) && !this.isAgent(user);
  }

  hasWishlistAccess(user: User): boolean {
    return this.hasAnyRole(user, ['ROLE_BROKER', 'ROLE_RETAILER', 'ROLE_AGENT', 'ROLE_COMPANY_ADMIN', 'ROLE_CUSTOMER']);
  }

  hasProductsAccess(user: User): boolean {
    return this.hasAnyRole(user, ['ROLE_FARMER', 'ROLE_BROKER', 'ROLE_AGENT', 'ROLE_COMPANY_ADMIN']);
  }

  hasOrdersAccess(user: User): boolean {
    return this.hasAnyRole(user, ['ROLE_RETAILER', 'ROLE_BROKER', 'ROLE_AGENT', 'ROLE_COMPANY_ADMIN', 'ROLE_CUSTOMER']);
  }

  hasDemandsAccess(user: User): boolean {
    return this.hasAnyRole(user, ['ROLE_RETAILER', 'ROLE_BROKER', 'ROLE_AGENT', 'ROLE_COMPANY_ADMIN']);
  }

  hasBidsAccess(user: User): boolean {
    return this.hasAnyRole(user, ['ROLE_BROKER', 'ROLE_AGENT', 'ROLE_COMPANY_ADMIN']);
  }

  private hasAnyRole(user: User, roles: string[]): boolean {
    const userRoles = user.group?.roles?.map(r => r.name) ?? [];
    return roles.some(r => userRoles.includes(r));
  }
}
