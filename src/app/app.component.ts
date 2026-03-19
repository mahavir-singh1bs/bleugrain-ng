import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet } from '@angular/router';
import { NgxSpinnerModule } from 'ngx-spinner';

import { SessionService } from './core/services/session.service';
import { CurrentUserStore } from './state/current-user.store';
import { GrainCartStore } from './state/graincart.store';
import { WishlistStore } from './state/wishlist.store';
import { NavbarComponent } from './layout/navbar/navbar.component';
import { FooterComponent } from './layout/footer/footer.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterOutlet, NavbarComponent, FooterComponent, NgxSpinnerModule],
  template: `
    <div class="app-shell">
      <app-navbar></app-navbar>
      <div class="app-content">
        <router-outlet></router-outlet>
        <app-footer></app-footer>
      </div>
    </div>
    <ngx-spinner bdColor="rgba(0,0,0,0.45)" size="medium" color="#fff" type="ball-clip-rotate"></ngx-spinner>
  `
})
export class AppComponent implements OnInit {
  constructor(
    private session: SessionService,
    private userStore: CurrentUserStore,
    private cartStore: GrainCartStore,
    private wishlistStore: WishlistStore,
  ) {}

  ngOnInit(): void {
    this.session.getCurrentUser().subscribe(user => {
      if (user) {
        this.userStore.setUser(user);
        this.cartStore.refresh().subscribe();
        this.wishlistStore.refresh().subscribe();
      }
    });
  }
}
