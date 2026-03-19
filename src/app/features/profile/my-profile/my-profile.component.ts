import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { MatCardModule } from '@angular/material/card';
import { MatListModule } from '@angular/material/list';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatDividerModule } from '@angular/material/divider';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatChipsModule } from '@angular/material/chips';
import { MatSnackBar } from '@angular/material/snack-bar';
import { CurrentUserStore } from '../../../state/current-user.store';
import { User } from '../../../shared/models';

@Component({
  selector: 'app-my-profile',
  standalone: true,
  imports: [
    CommonModule, RouterModule, FormsModule,
    MatCardModule, MatListModule, MatButtonModule,
    MatIconModule, MatDividerModule, MatProgressSpinnerModule, MatChipsModule
  ],
  template: `
    <div style="padding:16px;max-width:800px;margin:0 auto">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:20px">
        <h4 style="margin:0;display:flex;align-items:center;gap:8px">
          <mat-icon color="primary">person</mat-icon> My Profile
        </h4>
        <button mat-raised-button color="primary">
          <mat-icon>edit</mat-icon> Edit Profile
        </button>
      </div>

      <ng-container *ngIf="user$ | async as user; else loading">
        <mat-card>
          <mat-card-content style="padding:24px">
            <!-- Avatar & name header -->
            <div style="display:flex;align-items:center;gap:20px;margin-bottom:24px">
              <img [src]="user.defaultImage?.filepath || 'assets/img/avatars/default-avatar.png'"
                   style="width:80px;height:80px;border-radius:50%;object-fit:cover;border:3px solid #72c02c"
                   onerror="this.src='assets/img/avatars/default-avatar.png'" alt="avatar">
              <div>
                <h3 style="margin:0;font-weight:700">{{ user.firstName }} {{ user.lastName }}</h3>
                <p style="margin:4px 0 8px;color:#666">{{ user.username }}</p>
                <mat-chip color="primary" style="font-size:.8rem">{{ user.businessCategory }}</mat-chip>
              </div>
            </div>

            <mat-divider style="margin-bottom:16px"></mat-divider>

            <!-- Profile fields -->
            <mat-list>
              <mat-list-item>
                <mat-icon matListItemIcon color="primary">badge</mat-icon>
                <span matListItemTitle style="color:#666;font-size:.85rem">User ID</span>
                <span matListItemLine>{{ user.userNo }}</span>
              </mat-list-item>
              <mat-divider></mat-divider>

              <mat-list-item>
                <mat-icon matListItemIcon color="primary">email</mat-icon>
                <span matListItemTitle style="color:#666;font-size:.85rem">Email Address</span>
                <span matListItemLine>{{ user.emailAddress }}</span>
              </mat-list-item>
              <mat-divider></mat-divider>

              <mat-list-item>
                <mat-icon matListItemIcon color="primary">phone</mat-icon>
                <span matListItemTitle style="color:#666;font-size:.85rem">Mobile Number</span>
                <span matListItemLine>{{ user.mobileNo || 'Not provided' }}</span>
              </mat-list-item>
              <mat-divider></mat-divider>

              <mat-list-item>
                <mat-icon matListItemIcon color="primary">business</mat-icon>
                <span matListItemTitle style="color:#666;font-size:.85rem">Business Category</span>
                <span matListItemLine>{{ user.businessCategory }}</span>
              </mat-list-item>
              <mat-divider></mat-divider>

              <mat-list-item>
                <mat-icon matListItemIcon color="primary">group</mat-icon>
                <span matListItemTitle style="color:#666;font-size:.85rem">Role</span>
                <span matListItemLine>{{ user.group.roles?.[0]?.name || user.group.name || 'N/A' }}</span>
              </mat-list-item>
              <mat-divider></mat-divider>

              <mat-list-item>
                <mat-icon matListItemIcon color="primary">calendar_today</mat-icon>
                <span matListItemTitle style="color:#666;font-size:.85rem">Member Since</span>
                <span matListItemLine>{{ user.dateCreated | date:'dd MMMM yyyy' }}</span>
              </mat-list-item>
            </mat-list>
          </mat-card-content>
        </mat-card>
      </ng-container>

      <ng-template #loading>
        <div style="text-align:center;padding:64px">
          <mat-spinner diameter="48" style="margin:0 auto"></mat-spinner>
        </div>
      </ng-template>
    </div>
  `
})
export class MyProfileComponent implements OnInit {
  user$: Observable<User | null>;

  constructor(private userStore: CurrentUserStore, private snackBar: MatSnackBar) {
    this.user$ = this.userStore.user$;
  }

  ngOnInit(): void {}
}
