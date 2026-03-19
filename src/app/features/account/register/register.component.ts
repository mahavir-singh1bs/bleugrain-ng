import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, NgForm } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [
    CommonModule, FormsModule, RouterModule,
    MatIconModule, MatProgressSpinnerModule
  ],
  templateUrl: './register.component.html'
})
export class RegisterComponent {
  entity: any = { firstName: '', lastName: '', username: '', emailAddress: '', password: '', mobileNo: '', businessCategory: 'FARMER' };
  loading = false;
  error = '';

  businessCategories = ['FARMER', 'BROKER', 'RETAILER', 'AGENT', 'COMPANY'];

  constructor(private http: HttpClient, private router: Router, private snackBar: MatSnackBar) {}

  register(form: NgForm): void {
    if (form.invalid) return;
    this.loading = true;
    this.http.post<any>('register', this.entity).subscribe({
      next: res => {
        this.snackBar.open('Registration successful! Please verify your contact.', '', { panelClass: 'snack-success' });
        this.router.navigate(['/verifyContactNo']);
        this.loading = false;
      },
      error: err => {
        this.error = err.error?.message || 'Registration failed.';
        this.loading = false;
      }
    });
  }
}
