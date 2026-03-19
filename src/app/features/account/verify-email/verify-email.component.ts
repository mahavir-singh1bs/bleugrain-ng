import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-verify-email',
  standalone: true,
  imports: [CommonModule, RouterModule, MatButtonModule, MatIconModule],
  template: `
    <div class="auth-container">
      <div style="text-align:center;color:#fff">
        <mat-icon style="font-size:56px;height:56px;width:56px">mark_email_read</mat-icon>
        <h3 style="margin:16px 0 8px">Email Verification</h3>
        <p style="opacity:.85">{{ message }}</p>
        <a routerLink="/login" mat-raised-button style="background:#fff;color:#72c02c;margin-top:16px">Go to Login</a>
      </div>
    </div>`
})
export class VerifyEmailComponent implements OnInit {
  message = 'Verifying your email...';
  constructor(private route: ActivatedRoute, private http: HttpClient, private snackBar: MatSnackBar) {}
  ngOnInit(): void {
    const code = this.route.snapshot.queryParams['verificationCode'];
    if (code) {
      this.http.put('verifyEmail', { verificationCode: code }).subscribe({
        next: () => { this.message = 'Email verified successfully!'; this.snackBar.open('Email verified!', '', { panelClass: 'snack-success' }); },
        error: () => { this.message = 'Verification failed or link expired.'; }
      });
    }
  }
}
