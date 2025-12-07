import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Store } from '@ngrx/store';
import { TableModule } from 'primeng/table';
import { ButtonModule } from 'primeng/button';
import { CardModule } from 'primeng/card';
import { take } from 'rxjs';

import { UsersService, UserData } from '../services/users.service';
import { selectUserRole, selectUserToken } from '../store/user.selectors';
import { EditUserDialog } from './edit-user-dialog/edit-user-dialog';
import { UserProfile } from './user-profile/user-profile';
import { InviteUserDialog } from './invite-user-dialog/invite-user-dialog';

@Component({
  selector: 'app-dashboard',
  imports: [
    CommonModule,
    TableModule,
    ButtonModule,
    CardModule,
    EditUserDialog,
    UserProfile,
    InviteUserDialog,
  ],
  templateUrl: './dashboard.html',
})
export class Dashboard implements OnInit {
  users = signal<UserData[]>([]);
  loading = signal(true);
  userRole;
  userToken;
  isAdmin = signal(false);

  showDialog = signal(false);
  editingUser = signal<UserData | null>(null);

  showInviteDialog = signal(false);

  constructor(
    private usersService: UsersService,
    private store: Store,
  ) {
    this.userRole = this.store.select(selectUserRole);
    this.userToken = this.store.select(selectUserToken);

    // Subscribe to role changes
    this.userRole.subscribe((role) => {
      this.isAdmin.set(role === 'admin');
    });
  }

  ngOnInit(): void {
    this.loadUsers();
  }

  loadUsers(): void {
    this.loading.set(true);
    this.userToken.pipe(take(1)).subscribe((token) => {
      if (!token) {
        console.error('No token available');
        this.loading.set(false);
        return;
      }
      this.usersService.getUsers(token).subscribe({
        next: (data) => {
          this.users.set(data);
          this.loading.set(false);
        },
        error: (error) => {
          console.error('Error loading users:', error);
          this.loading.set(false);
        },
      });
    });
  }

  openEditDialog(user: UserData): void {
    this.editingUser.set(user);
    this.showDialog.set(true);
  }

  closeDialog(): void {
    this.showDialog.set(false);
    this.editingUser.set(null);
  }

  onSaveUser(updatedData: { firstName: string; lastName: string; role: 'user' | 'admin' }): void {
    const user = this.editingUser();
    if (!user) return;

    this.userToken.pipe(take(1)).subscribe((token) => {
      if (!token) return;
      this.usersService.updateUser(user.id, updatedData, token).subscribe({
        next: (updatedUser) => {
          const usersList = this.users();
          const index = usersList.findIndex((u) => u.id === user.id);
          if (index !== -1) {
            usersList[index] = updatedUser;
            this.users.set([...usersList]);
          }
          this.closeDialog();
        },
        error: (error) => {
          console.error('Error updating user:', error);
        },
      });
    });
  }

  openInviteDialog(): void {
    this.showInviteDialog.set(true);
  }

  closeInviteDialog(): void {
    this.showInviteDialog.set(false);
  }

  onInviteUser(userData: {
    firstName: string;
    lastName: string;
    email: string;
    password: string;
    role: 'user' | 'admin';
  }): void {
    this.userToken.pipe(take(1)).subscribe((token) => {
      if (!token) return;
      this.usersService.createUser(userData, token).subscribe({
        next: () => {
          this.closeInviteDialog();
          this.loadUsers();
        },
        error: (error) => {
          console.error('Error creating user:', error);
        },
      });
    });
  }
}
