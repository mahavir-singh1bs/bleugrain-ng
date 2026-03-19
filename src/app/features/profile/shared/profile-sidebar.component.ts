import { Component, Input, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';
import { Observable } from 'rxjs';
import { CurrentUserStore } from '../../../state/current-user.store';
import { User } from '../../../shared/models';

@Component({
  selector: 'app-profile-sidebar',
  standalone: true,
  imports: [CommonModule, RouterModule, MatIconModule],
  template: `
    <aside class="pp-sidebar" *ngIf="user$ | async as user">

      <!-- Avatar card -->
      <div class="pp-sidebar__avatar-card">
        <img class="pp-sidebar__avatar"
             [src]="user.defaultImage?.filepath || 'assets/img/avatars/default-avatar.png'"
             onerror="this.src='assets/img/avatars/default-avatar.png'" alt="avatar">
        <div class="pp-sidebar__name">{{ user.firstName }} {{ user.lastName }}</div>
        <div class="pp-sidebar__role">{{ getRoleLabel(user) }}</div>
      </div>

      <!-- Navigation -->
      <ul class="pp-nav">
        <li class="pp-nav__item" [class.active]="activePage === 'dashboard'">
          <a routerLink="/dashboard">
            <mat-icon>dashboard</mat-icon> Dashboard
          </a>
        </li>
        <li class="pp-nav__item" [class.active]="activePage === 'profile'">
          <a routerLink="/profile/me">
            <mat-icon>person_outline</mat-icon> Profile
          </a>
        </li>
        <li class="pp-nav__item" [class.active]="activePage === 'company'"
            *ngIf="hasAnyRole(user, ['ROLE_COMPANY_ADMIN', 'ROLE_AGENT'])">
          <a routerLink="/profile/company">
            <mat-icon>business</mat-icon> Company
          </a>
        </li>
        <li class="pp-nav__item" [class.active]="activePage === 'products'"
            *ngIf="hasAnyRole(user, ['ROLE_FARMER', 'ROLE_BROKER', 'ROLE_AGENT', 'ROLE_COMPANY_ADMIN'])">
          <a routerLink="/profile/products">
            <mat-icon>inventory_2</mat-icon> My Products
          </a>
        </li>
        <li class="pp-nav__item" [class.active]="activePage === 'demands'"
            *ngIf="hasAnyRole(user, ['ROLE_RETAILER', 'ROLE_BROKER', 'ROLE_AGENT', 'ROLE_COMPANY_ADMIN'])">
          <a routerLink="/profile/demands">
            <mat-icon>assignment</mat-icon> My Demands
          </a>
        </li>
        <li class="pp-nav__item" [class.active]="activePage === 'orders'"
            *ngIf="hasAnyRole(user, ['ROLE_RETAILER', 'ROLE_BROKER', 'ROLE_AGENT', 'ROLE_COMPANY_ADMIN', 'ROLE_CUSTOMER'])">
          <a routerLink="/profile/orders">
            <mat-icon>local_shipping</mat-icon> My Orders
          </a>
        </li>
        <li class="pp-nav__item" [class.active]="activePage === 'bids'"
            *ngIf="hasAnyRole(user, ['ROLE_RETAILER', 'ROLE_BROKER', 'ROLE_AGENT', 'ROLE_COMPANY_ADMIN'])">
          <a routerLink="/profile/bids">
            <mat-icon>gavel</mat-icon> My Bids
          </a>
        </li>
        <li class="pp-nav__item" [class.active]="activePage === 'wishlist'"
            *ngIf="hasAnyRole(user, ['ROLE_RETAILER', 'ROLE_BROKER', 'ROLE_AGENT', 'ROLE_COMPANY_ADMIN'])">
          <a routerLink="/wishlist">
            <mat-icon>favorite_border</mat-icon> Wishlist
          </a>
        </li>
        <li class="pp-nav__item" [class.active]="activePage === 'bankAccounts'"
            *ngIf="!hasAnyRole(user, ['ROLE_CUSTOMER', 'ROLE_RETAILER'])">
          <a routerLink="/profile/bankAccounts">
            <mat-icon>account_balance</mat-icon> Bank Accounts
          </a>
        </li>
        <li class="pp-nav__item" [class.active]="activePage === 'creditCards'"
            *ngIf="!hasAnyRole(user, ['ROLE_FARMER', 'ROLE_RETAILER'])">
          <a routerLink="/profile/creditCards">
            <mat-icon>credit_card</mat-icon> Credit Cards
          </a>
        </li>
        <li class="pp-nav__item" [class.active]="activePage === 'reviews'"
            *ngIf="!hasAnyRole(user, ['ROLE_CUSTOMER', 'ROLE_RETAILER'])">
          <a routerLink="/profile/reviews">
            <mat-icon>star_outline</mat-icon> Reviews
          </a>
        </li>
        <li class="pp-nav__item" [class.active]="activePage === 'history'"
            *ngIf="!hasAnyRole(user, ['ROLE_CUSTOMER', 'ROLE_RETAILER'])">
          <a routerLink="/profile/history">
            <mat-icon>history</mat-icon> History
          </a>
        </li>
        <li class="pp-nav__item" [class.active]="activePage === 'settings'">
          <a routerLink="/profile/settings">
            <mat-icon>settings</mat-icon> Settings
          </a>
        </li>
      </ul>

      <!-- Satisfaction bars -->
      <div class="pp-satisfaction">
        <div class="pp-satisfaction__title">
          <mat-icon>bar_chart</mat-icon> Reviews
        </div>
        <div class="pp-satisfaction__row">
          <span>Customer Satisfaction</span><span class="pp-pct">92%</span>
        </div>
        <div class="pp-satisfaction__bar"><div style="width:92%"></div></div>
        <div class="pp-satisfaction__row">
          <span>Product Quality</span><span class="pp-pct">96%</span>
        </div>
        <div class="pp-satisfaction__bar"><div style="width:96%"></div></div>
        <div class="pp-satisfaction__row">
          <span>Delivery on Time</span><span class="pp-pct">97%</span>
        </div>
        <div class="pp-satisfaction__bar"><div style="width:97%"></div></div>
      </div>

    </aside>
  `
})
export class ProfileSidebarComponent implements OnInit {
  @Input() activePage = '';

  user$: Observable<User | null>;

  constructor(private userStore: CurrentUserStore) {
    this.user$ = this.userStore.user$;
  }

  ngOnInit(): void {}

  hasAnyRole(user: User, roles: string[]): boolean {
    const userRoles = user.group?.roles?.map(r => r.name) || [];
    return roles.some(r => userRoles.includes(r));
  }

  getRoleLabel(user: User): string {
    const role = user.group?.roles?.[0]?.name || '';
    return role.replace('ROLE_', '').replace(/_/g, ' ')
      .toLowerCase().replace(/\b\w/g, c => c.toUpperCase());
  }
}
