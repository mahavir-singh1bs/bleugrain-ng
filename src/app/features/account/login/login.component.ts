import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSnackBar } from '@angular/material/snack-bar';
import { AuthService, LoginCredentials } from '../../../core/services/auth.service';
import { CurrentUserStore } from '../../../state/current-user.store';
import { GrainCartStore } from '../../../state/graincart.store';
import { WishlistStore } from '../../../state/wishlist.store';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [
    CommonModule, FormsModule, RouterModule,
    MatIconModule, MatProgressSpinnerModule
  ],
  templateUrl: './login.component.html'
})
export class LoginComponent {
  credentials: LoginCredentials = { username: '', password: '' };
  loading = false;
  error = '';
  hidePassword = true;

  constructor(
    private authService: AuthService,
    private userStore: CurrentUserStore,
    private cartStore: GrainCartStore,
    private wishlistStore: WishlistStore,
    private router: Router,
    private snackBar: MatSnackBar,
  ) {}

  login(): void {
    if (!this.credentials.username || !this.credentials.password) return;
    this.loading = true;
    this.error = '';
    this.authService.login(this.credentials).subscribe({
      next: res => {
        if (res.user) {
          this.userStore.setUser(res.user);
          this.cartStore.refresh().subscribe();
          this.wishlistStore.refresh().subscribe();
          this.snackBar.open('Welcome back, ' + res.user.firstName + '!', '', { panelClass: 'snack-success' });
          this.router.navigate(['/dashboard']);
        } else {
          this.error = 'Invalid credentials.';
        }
        this.loading = false;
      },
      error: () => { this.error = 'Login failed. Check your credentials.'; this.loading = false; }
    });
  }
}
