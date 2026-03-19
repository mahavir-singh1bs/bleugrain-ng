import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { NgxSpinnerService } from 'ngx-spinner';
import { MatTableModule } from '@angular/material/table';
import { MatPaginatorModule } from '@angular/material/paginator';
import { MatSortModule } from '@angular/material/sort';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatChipsModule } from '@angular/material/chips';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatCardModule } from '@angular/material/card';
import { BaseListComponent } from '../../../shared/base-list.component';
import { Demand } from '../../../shared/models';

@Component({
  selector: 'app-demand-list',
  standalone: true,
  imports: [
    CommonModule, FormsModule,
    MatTableModule, MatPaginatorModule, MatSortModule,
    MatFormFieldModule, MatInputModule, MatButtonModule,
    MatIconModule, MatChipsModule, MatProgressSpinnerModule,
    MatTooltipModule, MatCardModule
  ],
  templateUrl: './demand-list.component.html'
})
export class DemandListComponent extends BaseListComponent<Demand> {
  override get apiUrl() { return 'demands/all'; }
  override get entityKey() { return 'demands'; }

  displayedColumns = ['name', 'quantity', 'maxPrice', 'owner', 'status', 'dateCreated', 'actions'];

  constructor(http: HttpClient, spinner: NgxSpinnerService) {
    super(http, spinner);
  }

  getStatusChipClass(status: string): string {
    const map: Record<string, string> = {
      'ACTIVE': 'chip-active',
      'INACTIVE': 'chip-inactive',
      'FULFILLED': 'chip-active',
      'PENDING': 'chip-pending',
      'EXPIRED': 'chip-danger'
    };
    return map[status] || 'chip-inactive';
  }
}
