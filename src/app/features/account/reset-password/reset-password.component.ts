import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-reset-password',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule, MatCardModule, MatFormFieldModule, MatInputModule, MatButtonModule, MatIconModule],
  template: `
    <div class="auth-container">
      <mat-card class="auth-card">
        <mat-card-header>
          <div style="text-align:center;width:100%;padding:16px 0 8px">
            <h2 style="margin:0 0 4px;color:#72c02c;font-weight:700">Bleugrain</h2>
            <h2 style="margin:8px 0 0;color:#72c02c;font-weight:700">Reset Password</h2>
          </div>
        </mat-card-header>
        <mat-card-content style="padding:16px 24px">
          <mat-form-field style="width:100%">
            <mat-label>New Password</mat-label>
            <input matInput [type]="hide ? 'password' : 'text'" [(ngModel)]="password" name="password" required minlength="6">
            <mat-icon matPrefix>lock</mat-icon>
            <button mat-icon-button matSuffix (click)="hide=!hide" type="button">
              <mat-icon>{{ hide ? 'visibility_off' : 'visibility' }}</mat-icon>
            </button>
          </mat-form-field>
        </mat-card-content>
        <mat-card-actions style="padding:0 24px 20px">
          <button mat-raised-button color="primary" style="width:100%;height:44px" (click)="reset()">Reset Password</button>
        </mat-card-actions>
      </mat-card>
    </div>`
})
export class ResetPasswordComponent implements OnInit {
  password = '';
  resetCode = '';
  hide = true;
  constructor(private route: ActivatedRoute, private http: HttpClient, private router: Router, private snackBar: MatSnackBar) {}
  ngOnInit(): void { this.resetCode = this.route.snapshot.queryParams['resetCode']; }
  reset(): void {
    this.http.post('resetPassword', { resetCode: this.resetCode, password: this.password }).subscribe({
      next: () => { this.snackBar.open('Password reset successfully!', '', { panelClass: 'snack-success' }); this.router.navigate(['/login']); },
      error: () => this.snackBar.open('Reset failed. Link may have expired.', '', { panelClass: 'snack-error' })
    });
  }
}
