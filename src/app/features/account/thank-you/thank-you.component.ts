import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-thank-you',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `<div class="container mt-5 text-center"><div class="card shadow p-5"><i class="bi bi-check-circle-fill text-success" style="font-size:4rem"></i><h3 class="mt-3">Thank You!</h3><p>Your registration is complete. Please check your email to verify your account.</p><a routerLink="/login" class="btn btn-success mt-3">Sign In</a></div></div>`
})
export class ThankYouComponent {}
