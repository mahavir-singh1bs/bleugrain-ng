import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-agents',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `<div class="container mt-4"><h2>Agents</h2></div>`
})
export class AgentsComponent {}
