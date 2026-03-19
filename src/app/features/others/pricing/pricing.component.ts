import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-others-pricing',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `<div class="container mt-4"><h2>Pricing Plans</h2></div>`
})
export class OthersPricingComponent {}
