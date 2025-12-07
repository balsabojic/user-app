import { Component, EventEmitter, Input, Output, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { DialogModule } from 'primeng/dialog';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { PasswordModule } from 'primeng/password';
import { FloatLabelModule } from 'primeng/floatlabel';
import { SelectModule } from 'primeng/select';

@Component({
  selector: 'app-invite-user-dialog',
  imports: [
    CommonModule,
    FormsModule,
    DialogModule,
    ButtonModule,
    InputTextModule,
    PasswordModule,
    FloatLabelModule,
    SelectModule,
  ],
  templateUrl: './invite-user-dialog.html',
})
export class InviteUserDialog {
  @Input() set visible(value: boolean) {
    this._visible = value;
    if (!value) {
      this.resetForm();
    }
  }
  get visible(): boolean {
    return this._visible;
  }
  private _visible = false;

  @Output() visibleChange = new EventEmitter<boolean>();
  @Output() invite = new EventEmitter<{
    firstName: string;
    lastName: string;
    email: string;
    password: string;
    role: 'user' | 'admin';
  }>();
  @Output() cancel = new EventEmitter<void>();

  inviteForm = signal({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    role: 'user' as 'user' | 'admin',
  });

  roleOptions = [
    { label: 'User', value: 'user' },
    { label: 'Admin', value: 'admin' },
  ];

  onInvite(): void {
    const form = this.inviteForm();
    if (form.firstName && form.lastName && form.email && form.password && form.role) {
      this.invite.emit(form);
      this.resetForm();
    }
  }

  onCancel(): void {
    this.visible = false;
    this.visibleChange.emit(false);
    this.cancel.emit();
    this.resetForm();
  }

  onHide(): void {
    this.visible = false;
    this.visibleChange.emit(false);
    this.resetForm();
  }

  resetForm(): void {
    this.inviteForm.set({
      firstName: '',
      lastName: '',
      email: '',
      password: '',
      role: 'user',
    });
  }

  updateFirstName(value: string): void {
    this.inviteForm.set({ ...this.inviteForm(), firstName: value });
  }

  updateLastName(value: string): void {
    this.inviteForm.set({ ...this.inviteForm(), lastName: value });
  }

  updateEmail(value: string): void {
    this.inviteForm.set({ ...this.inviteForm(), email: value });
  }

  updatePassword(value: string): void {
    this.inviteForm.set({ ...this.inviteForm(), password: value });
  }

  updateRole(value: 'user' | 'admin'): void {
    this.inviteForm.set({ ...this.inviteForm(), role: value });
  }

  isFormValid(): boolean {
    const form = this.inviteForm();
    return !!(form.firstName && form.lastName && form.email && form.password && form.role);
  }
}
