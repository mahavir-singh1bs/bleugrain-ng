import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-forgot-password',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule, MatCardModule, MatFormFieldModule, MatInputModule, MatButtonModule, MatIconModule],
  template: `
    <div class="auth-container">
      <mat-card class="auth-card">
        <mat-card-header>
          <div style="text-align:center;width:100%;padding:16px 0 8px">
            <h2 style="margin:0 0 4px;color:#72c02c;font-weight:700">Bleugrain</h2>
            <h2 style="margin:8px 0 0;color:#72c02c;font-weight:700">Forgot Password</h2>
            <p style="color:#666;margin:4px 0 0">Enter your email to receive a reset link</p>
          </div>
        </mat-card-header>
        <mat-card-content style="padding:16px 24px">
          <mat-form-field style="width:100%">
            <mat-label>Email Address</mat-label>
            <input matInput type="email" [(ngModel)]="email" name="email" required (keyup.enter)="send()">
            <mat-icon matPrefix>email</mat-icon>
          </mat-form-field>
        </mat-card-content>
        <mat-card-actions style="padding:0 24px 20px;display:flex;flex-direction:column;gap:12px">
          <button mat-raised-button color="primary" style="width:100%;height:44px" (click)="send()">Send Reset Link</button>
          <p style="text-align:center;margin:0;font-size:.9rem">
            Remember it? <a routerLink="/login" style="color:#72c02c;font-weight:500">Sign In</a>
          </p>
        </mat-card-actions>
      </mat-card>
    </div>`
})
export class ForgotPasswordComponent {
  email = '';
  constructor(private http: HttpClient, private snackBar: MatSnackBar) {}
  send(): void {
    this.http.post('forgotPassword', { emailAddress: this.email }).subscribe({
      next: () => this.snackBar.open('Reset link sent to ' + this.email, '', { panelClass: 'snack-success' }),
      error: () => this.snackBar.open('Failed to send reset link.', '', { panelClass: 'snack-error' })
    });
  }
}
