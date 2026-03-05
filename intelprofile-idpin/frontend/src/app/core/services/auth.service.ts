import { Injectable, signal, computed } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { tap, catchError, of } from 'rxjs';
import { ApiService } from './api.service';

export interface User {
  id: string;
  email: string;
  user_type?: string;
  company_id?: string;
  agency_id?: string;
  approval_status?: string;
  roles: string[];
}

export interface LoginResponse {
  token: string;
  expiresIn: string;
  user: User;
}

export interface RegisterPayload {
  email: string;
  password: string;
  user_type: 'COMPANY' | 'BVA' | 'RA' | 'CANDIDATE';
  company_id?: string;
  agency_id?: string;
  first_name?: string;
  last_name?: string;
  phone?: string;
}

const TOKEN_KEY = 'idpin_token';
const USER_KEY = 'idpin_user';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private token = signal<string | null>(this.getStoredToken());
  private user = signal<User | null>(this.getStoredUser());

  currentUser = computed(() => this.user());
  isLoggedIn = computed(() => !!this.token());

  constructor(
    private http: HttpClient,
    private api: ApiService,
    private router: Router
  ) {}

  private getStoredToken(): string | null {
    return typeof localStorage !== 'undefined' ? localStorage.getItem(TOKEN_KEY) : null;
  }

  private getStoredUser(): User | null {
    const raw = typeof localStorage !== 'undefined' ? localStorage.getItem(USER_KEY) : null;
    return raw ? JSON.parse(raw) : null;
  }

  getToken(): string | null {
    return this.token();
  }

  login(email: string, password: string) {
    return this.http
      .post<{ success: boolean; data: LoginResponse }>(`${this.api.base}/auth/login`, { email, password })
      .pipe(
        tap((res) => {
          if (res.success && res.data.token) {
            localStorage.setItem(TOKEN_KEY, res.data.token);
            localStorage.setItem(USER_KEY, JSON.stringify(res.data.user));
            this.token.set(res.data.token);
            this.user.set(res.data.user);
          }
        }),
        catchError((err) => of(err))
      );
  }

  register(payload: RegisterPayload) {
    return this.http
      .post<{ success: boolean; data: unknown }>(`${this.api.base}/auth/register`, payload)
      .pipe(catchError((err) => of(err)));
  }

  fetchMe() {
    return this.http
      .get<{ success: boolean; data: { user: User } }>(`${this.api.base}/auth/me`)
      .pipe(
        tap((res) => {
          if (res.success && res.data.user) {
            localStorage.setItem(USER_KEY, JSON.stringify(res.data.user));
            this.user.set(res.data.user);
          }
        }),
        catchError(() => of(null))
      );
  }

  logout() {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
    this.token.set(null);
    this.user.set(null);
    this.router.navigate(['/login']);
  }

  hasRole(role: string): boolean {
    const u = this.user();
    return u?.roles?.some((r) => r.toUpperCase() === role.toUpperCase()) ?? false;
  }
}
