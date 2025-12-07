import { createFeatureSelector, createSelector } from '@ngrx/store';
import { User } from './app.state';

export const selectUserState = createFeatureSelector<User>('user');

export const selectUserEmail = createSelector(
  selectUserState,
  (state: User) => state?.email ?? null,
);

export const selectUserToken = createSelector(
  selectUserState,
  (state: User) => state?.token ?? null,
);

export const selectUserRole = createSelector(selectUserState, (state: User) => state?.role ?? null);

export const selectIsAuthenticated = createSelector(selectUserState, (state: User) =>
  state ? state.email !== null && state.token !== null : false,
);
