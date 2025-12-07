import { createAction, props } from '@ngrx/store';

export const login = createAction('[Auth] Login', props<{ email: string; password: string }>());

export const loginSuccess = createAction(
  '[Auth] Login Success',
  props<{ email: string; token: string; role: 'user' | 'admin' }>(),
);

export const loginFailure = createAction('[Auth] Login Failure', props<{ error: string }>());

export const setUser = createAction('[Auth] Set User', props<{ email: string }>());

export const clearUser = createAction('[Auth] Clear User');
