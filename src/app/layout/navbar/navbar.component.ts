import { Component, OnInit, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { MatIconModule } from '@angular/material/icon';
import { MatTooltipModule } from '@angular/material/tooltip';

import { CurrentUserStore } from '../../state/current-user.store';
import { GrainCartStore } from '../../state/graincart.store';
import { WishlistStore } from '../../state/wishlist.store';
import { AuthService } from '../../core/services/auth.service';
import { User, Category } from '../../shared/models';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [
    CommonModule, RouterModule, FormsModule,
    MatIconModule, MatTooltipModule,
  ],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.scss'
})
export class NavbarComponent implements OnInit {
  user$: Observable<User | null>;
  cartCount$: Observable<number>;
  wishlistCount$: Observable<number>;
  keywords = '';
  categories: Category[] = [];

  // Mobile menu state
  mobileMenuOpen = false;
  openCategories: Set<string> = new Set();

  // Mobile account dropdown
  accountDropdownOpen = false;

  // Desktop topbar "My Account" dropdown
  topbarMenuOpen = false;

  constructor(
    private userStore: CurrentUserStore,
    private cartStore: GrainCartStore,
    private wishlistStore: WishlistStore,
    private authService: AuthService,
    private router: Router,
    private http: HttpClient,
  ) {
    this.user$ = this.userStore.user$;
    this.cartCount$ = this.cartStore.itemCount$;
    this.wishlistCount$ = this.wishlistStore.itemCount$;
  }

  ngOnInit(): void {
    this.http.get<any>('categories/').subscribe({
      next: res => { this.categories = Array.isArray(res) ? res : (res.data || []); }
    });
  }

  // Close mobile menu on route change / resize
  @HostListener('window:resize')
  onResize(): void {
    if (window.innerWidth >= 768) {
      this.mobileMenuOpen = false;
      this.accountDropdownOpen = false;
    }
    this.topbarMenuOpen = false;
  }

  // Close dropdowns when clicking outside their containers
  @HostListener('document:click', ['$event'])
  onDocumentClick(event: Event): void {
    const target = event.target as HTMLElement;
    if (!target.closest('.mobile-account')) {
      this.accountDropdownOpen = false;
    }
    if (!target.closest('.topbar-dropdown--account')) {
      this.topbarMenuOpen = false;
    }
  }

  toggleAccountDropdown(): void {
    this.accountDropdownOpen = !this.accountDropdownOpen;
  }

  closeAccountDropdown(): void {
    this.accountDropdownOpen = false;
  }

  toggleTopbarMenu(): void {
    this.topbarMenuOpen = !this.topbarMenuOpen;
  }

  closeTopbarMenu(): void {
    this.topbarMenuOpen = false;
  }

  toggleMobileMenu(): void {
    this.mobileMenuOpen = !this.mobileMenuOpen;
    document.body.style.overflow = this.mobileMenuOpen ? 'hidden' : '';
  }

  closeMobileMenu(): void {
    this.mobileMenuOpen = false;
    document.body.style.overflow = '';
  }

  toggleCategory(key: string): void {
    this.openCategories.has(key)
      ? this.openCategories.delete(key)
      : this.openCategories.add(key);
  }

  isCategoryOpen(key: string): boolean {
    return this.openCategories.has(key);
  }

  search(): void {
    if (this.keywords.trim()) {
      this.router.navigate(['/search/grid/product', this.keywords]);
      this.closeMobileMenu();
    }
  }

  searchKeyword(keyword: string): void {
    this.router.navigate(['/search/grid/product', keyword]);
    this.closeMobileMenu();
  }

  logout(): void {
    this.authService.logout().subscribe({
      next: () => {
        this.userStore.setUser(null);
        this.closeMobileMenu();
        this.router.navigate(['/login']);
      }
    });
  }

  getAvatar(user: User): string {
    return user.defaultImage?.filepath || 'assets/img/avatars/default-avatar.png';
  }

  hasBidsAccess(user: User): boolean {
    return this.hasAnyRole(user, ['ROLE_BROKER', 'ROLE_AGENT', 'ROLE_COMPANY_ADMIN']);
  }

  isAdmin(user: User): boolean {
    return this.hasAnyRole(user, ['ROLE_ADMIN', 'ROLE_SUPER_ADMIN']);
  }

  isFarmer(user: User): boolean {
    return this.hasAnyRole(user, ['ROLE_FARMER']);
  }

  // Farmers sell products; brokers manage both
  hasWishlistAccess(user: User): boolean {
    return this.hasAnyRole(user, ['ROLE_BROKER', 'ROLE_RETAILER', 'ROLE_AGENT', 'ROLE_COMPANY_ADMIN', 'ROLE_CUSTOMER']);
  }

  hasProductsAccess(user: User): boolean {
    return this.hasAnyRole(user, ['ROLE_FARMER', 'ROLE_BROKER', 'ROLE_AGENT', 'ROLE_COMPANY_ADMIN']);
  }

  // Orders: retailers, brokers, agents, company admins — NOT farmers
  hasOrdersAccess(user: User): boolean {
    return this.hasAnyRole(user, ['ROLE_RETAILER', 'ROLE_BROKER', 'ROLE_AGENT', 'ROLE_COMPANY_ADMIN', 'ROLE_CUSTOMER']);
  }

  // Demands: same as orders — NOT farmers
  hasDemandsAccess(user: User): boolean {
    return this.hasAnyRole(user, ['ROLE_RETAILER', 'ROLE_BROKER', 'ROLE_AGENT', 'ROLE_COMPANY_ADMIN']);
  }

  private hasAnyRole(user: User, roles: string[]): boolean {
    const userRoles = user.group?.roles?.map(r => r.name) ?? [];
    return roles.some(r => userRoles.includes(r));
  }
}
