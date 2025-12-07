import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Store } from '@ngrx/store';
import { Router } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { TooltipModule } from 'primeng/tooltip';

import { selectUserEmail, selectUserRole } from '../../store/user.selectors';
import { clearUser } from '../../store/user.actions';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-user-profile',
  imports: [CommonModule, ButtonModule, TooltipModule],
  templateUrl: './user-profile.html',
})
export class UserProfile {
  readonly userEmail: Observable<string | null>;
  readonly userRole: Observable<string | null>;

  constructor(
    private store: Store,
    private router: Router,
  ) {
    this.userEmail = this.store.select(selectUserEmail);
    this.userRole = this.store.select(selectUserRole);
  }

  logout(): void {
    this.store.dispatch(clearUser());
    this.router.navigate(['/auth']);
  }
}
