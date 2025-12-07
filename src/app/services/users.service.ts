import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

export type UserData = {
  id: number;
  email: string;
  firstName: string;
  lastName: string;
  role: 'user' | 'admin';
  createdAt: string;
  updatedAt: string;
};

@Injectable({
  providedIn: 'root',
})
export class UsersService {
  // Base URL for users API - localhost for development
  private apiUrl = 'http://localhost:3000/users';

  constructor(private http: HttpClient) {}

  getUsers(token: string): Observable<UserData[]> {
    const headers = new HttpHeaders({
      Authorization: `Bearer ${token}`,
    });
    return this.http.get<UserData[]>(this.apiUrl, { headers });
  }

  updateUser(id: number, user: Partial<UserData>, token: string): Observable<UserData> {
    const headers = new HttpHeaders({
      Authorization: `Bearer ${token}`,
    });
    return this.http.patch<UserData>(
      `${this.apiUrl}/${id}`,
      {
        firstName: user.firstName,
        lastName: user.lastName,
        email: user.email,
        role: user.role,
      },
      { headers },
    );
  }

  createUser(
    userData: {
      firstName: string;
      lastName: string;
      email: string;
      password: string;
      role: 'user' | 'admin';
    },
    token: string,
  ): Observable<UserData> {
    const headers = new HttpHeaders({
      Authorization: `Bearer ${token}`,
    });
    return this.http.post<UserData>(this.apiUrl, userData, { headers });
  }
}
