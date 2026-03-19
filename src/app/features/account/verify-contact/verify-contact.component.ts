import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-verify-contact',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule, MatCardModule, MatFormFieldModule, MatInputModule, MatButtonModule, MatIconModule],
  template: `
    <div class="auth-container">
      <mat-card class="auth-card">
        <mat-card-header>
          <div style="text-align:center;width:100%;padding:16px 0 8px">
            <h2 style="margin:0 0 4px;color:#72c02c;font-weight:700">Bleugrain</h2>
            <h2 style="margin:8px 0 0;color:#72c02c;font-weight:700">Verify Contact</h2>
            <p style="color:#666;margin:4px 0 0">Enter the code sent to your mobile</p>
          </div>
        </mat-card-header>
        <mat-card-content style="padding:16px 24px">
          <mat-form-field style="width:100%">
            <mat-label>Verification Code</mat-label>
            <input matInput [(ngModel)]="code" name="code" required (keyup.enter)="verify()">
            <mat-icon matPrefix>sms</mat-icon>
          </mat-form-field>
        </mat-card-content>
        <mat-card-actions style="padding:0 24px 20px">
          <button mat-raised-button color="primary" style="width:100%;height:44px" (click)="verify()">Verify</button>
        </mat-card-actions>
      </mat-card>
    </div>`
})
export class VerifyContactComponent {
  code = '';
  constructor(private http: HttpClient, private route: ActivatedRoute, private router: Router, private snackBar: MatSnackBar) {
    this.route.queryParams.subscribe(p => { if (p['code']) this.code = p['code']; });
  }
  verify(): void {
    this.http.put('verifyContactNo', { code: this.code }).subscribe({
      next: () => { this.snackBar.open('Contact verified!', '', { panelClass: 'snack-success' }); this.router.navigate(['/login']); },
      error: () => this.snackBar.open('Verification failed.', '', { panelClass: 'snack-error' })
    });
  }
}
