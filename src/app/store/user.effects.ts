import { Injectable, inject } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { Router } from '@angular/router';
import { AuthService } from '../services/auth.service';
import { login, loginSuccess, loginFailure } from './user.actions';
import { catchError, map, switchMap, tap } from 'rxjs/operators';
import { of } from 'rxjs';

@Injectable()
export class UserEffects {
  private actions = inject(Actions);
  private authService = inject(AuthService);
  private router = inject(Router);

  login = createEffect(() =>
    this.actions.pipe(
      ofType(login),
      switchMap(({ email, password }) =>
        this.authService.login({ email, password }).pipe(
          map((response) => {
            const action = loginSuccess({
              email: response.user.email,
              token: response.access_token,
              role: response.user.role,
            });
            return action;
          }),
          catchError((error) => {
            console.error('Login error:', error);
            return of(loginFailure({ error: error.message || 'Login failed' }));
          }),
        ),
      ),
    ),
  );

  loginSuccess = createEffect(
    () =>
      this.actions.pipe(
        ofType(loginSuccess),
        tap((action) => {
          this.router.navigate(['/dashboard']);
        }),
      ),
    { dispatch: false },
  );
}
