import { Component, EventEmitter, Input, Output, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { DialogModule } from 'primeng/dialog';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { SelectModule } from 'primeng/select';

import { UserData } from '../../services/users.service';

@Component({
  selector: 'app-edit-user-dialog',
  imports: [CommonModule, FormsModule, DialogModule, ButtonModule, InputTextModule, SelectModule],
  templateUrl: './edit-user-dialog.html',
})
export class EditUserDialog {
  @Input() set visible(value: boolean) {
    this._visible = value;
  }
  get visible(): boolean {
    return this._visible;
  }
  private _visible = false;

  @Input() set user(value: UserData | null) {
    if (value) {
      this.editForm.set({
        firstName: value.firstName,
        lastName: value.lastName,
        role: value.role,
      });
    }
  }

  @Output() visibleChange = new EventEmitter<boolean>();
  @Output() save = new EventEmitter<{
    firstName: string;
    lastName: string;
    role: 'user' | 'admin';
  }>();
  @Output() cancel = new EventEmitter<void>();

  editForm = signal<{ firstName: string; lastName: string; role: 'user' | 'admin' }>({
    firstName: '',
    lastName: '',
    role: 'user',
  });

  roleOptions = [
    { label: 'User', value: 'user' },
    { label: 'Admin', value: 'admin' },
  ];

  onSave(): void {
    this.save.emit(this.editForm());
  }

  onCancel(): void {
    this.visible = false;
    this.visibleChange.emit(false);
    this.cancel.emit();
  }

  onHide(): void {
    this.visible = false;
    this.visibleChange.emit(false);
  }

  updateFirstName(value: string): void {
    this.editForm.set({ ...this.editForm(), firstName: value });
  }

  updateLastName(value: string): void {
    this.editForm.set({ ...this.editForm(), lastName: value });
  }

  updateRole(value: 'user' | 'admin'): void {
    this.editForm.set({ ...this.editForm(), role: value });
  }
}
