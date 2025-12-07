export interface User {
  email: string | null;
  token: string | null;
  role: 'user' | 'admin' | null;
}

export interface AppState {
  user: User;
}
