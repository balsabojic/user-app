import { createReducer, on } from '@ngrx/store';
import { User } from './app.state';
import { setUser, clearUser, loginSuccess } from './user.actions';

// Load initial state from localStorage
const loadStateFromStorage = (): User => {
  try {
    const savedState = localStorage.getItem('userState');
    if (savedState) {
      return JSON.parse(savedState);
    }
  } catch (error) {
    console.error('Error loading state from localStorage:', error);
  }
  return {
    email: null,
    token: null,
    role: null,
  };
};

// Save state to localStorage
const saveStateToStorage = (state: User): void => {
  try {
    localStorage.setItem('userState', JSON.stringify(state));
  } catch (error) {
    console.error('Error saving state to localStorage:', error);
  }
};

export const initialState: User = loadStateFromStorage();

export const userReducer = createReducer(
  initialState,
  on(setUser, (state, { email }) => {
    const newState = { ...state, email };
    saveStateToStorage(newState);
    return newState;
  }),
  on(loginSuccess, (state, { email, token, role }) => {
    const newState = { ...state, email, token, role };
    saveStateToStorage(newState);
    return newState;
  }),
  on(clearUser, () => {
    const newState = { email: null, token: null, role: null };
    localStorage.removeItem('userState');
    return newState;
  }),
);
