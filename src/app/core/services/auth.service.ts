import { Injectable } from '@angular/core';
import { BehaviorSubject, catchError, finalize, map, Observable, shareReplay, tap, throwError } from 'rxjs';
import { ApiService } from './api.service';
import { User, AuthResponse } from '../models/user.model';
import { ToastService } from './toast.service';

interface RefreshSessionResponse {
  token: string;
  refreshToken: string;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private currentUserSubject = new BehaviorSubject<User | null>(null);
  public currentUser$: Observable<User | null> = this.currentUserSubject.asObservable();
  private refreshInFlight?: Observable<string>;

  constructor(private apiService: ApiService, private toast: ToastService) {
    this.loadInitialUser();
  }

  private loadInitialUser(): void {
    const savedUser = localStorage.getItem('carco_user');
    const token = localStorage.getItem('carco_token');
    if (savedUser && token) {
      try {
        this.currentUserSubject.next(JSON.parse(savedUser));
      } catch (e) {
        this.logout();
      }
    }
  }

  public get currentUserValue(): User | null {
    return this.currentUserSubject.value;
  }

  public get getToken(): string | null {
    return localStorage.getItem('carco_token');
  }

  public get getRefreshToken(): string | null {
    return localStorage.getItem('carco_refresh_token');
  }

  public get isLoggedIn(): boolean {
    return !!this.getToken && !!this.currentUserValue;
  }

  public get isAdmin(): boolean {
    return this.currentUserValue?.role === 'admin';
  }

  register(userData: { fullName: string; email: string; password: string }): Observable<AuthResponse> {
    return this.apiService.post<AuthResponse>('/users/register', userData).pipe(
      tap((res) => {
        if (res.token && res.user) {
          this.setSession(res.user, res.token, res.refreshToken);
          this.toast.success('تم إنشاء الحساب وتسجيل الدخول بنجاح!', 'مرحباً بك');
        }
      })
    );
  }

  login(credentials: { email: string; password: string }): Observable<AuthResponse> {
    return this.apiService.post<AuthResponse>('/users/login', credentials).pipe(
      tap((res) => {
        if (res.token && res.user) {
          this.setSession(res.user, res.token, res.refreshToken);
          this.toast.success(`مرحباً بعودتك، ${res.user.fullName}!`, 'تسجيل دخول');
        }
      })
    );
  }

  refreshSession(): Observable<string> {
    if (this.refreshInFlight) return this.refreshInFlight;

    const refreshToken = this.getRefreshToken;
    if (!refreshToken) {
      this.clearSession();
      return throwError(() => new Error('Refresh token is unavailable'));
    }

    this.refreshInFlight = this.apiService.post<RefreshSessionResponse>('/users/refresh', { refreshToken }).pipe(
      map((session) => {
        if (!session.token || !session.refreshToken) {
          throw new Error('The refresh response did not contain a complete session');
        }
        localStorage.setItem('carco_token', session.token);
        localStorage.setItem('carco_refresh_token', session.refreshToken);
        return session.token;
      }),
      catchError((error) => {
        this.clearSession();
        return throwError(() => error);
      }),
      finalize(() => {
        this.refreshInFlight = undefined;
      }),
      shareReplay({ bufferSize: 1, refCount: false })
    );

    return this.refreshInFlight;
  }

  logout(): void {
    this.clearSession();
    this.toast.info('تم تسجيل الخروج بنجاح.');
  }

  clearInvalidSession(): void {
    this.clearSession();
  }

  private setSession(user: User, token: string, refreshToken?: string): void {
    localStorage.setItem('carco_token', token);
    if (refreshToken) {
      localStorage.setItem('carco_refresh_token', refreshToken);
    } else {
      localStorage.removeItem('carco_refresh_token');
    }
    localStorage.setItem('carco_user', JSON.stringify(user));
    this.currentUserSubject.next(user);
  }

  private clearSession(): void {
    localStorage.removeItem('carco_token');
    localStorage.removeItem('carco_refresh_token');
    localStorage.removeItem('carco_user');
    this.currentUserSubject.next(null);
  }

  // Admin APIs
  getAllUsers(params?: { page?: number; limit?: number }): Observable<User[]> {
    return this.apiService.get<User[]>('/users', params);
  }

  toggleBlockUser(id: string): Observable<{ success: boolean; message: string; isBlocked: boolean }> {
    return this.apiService.patch<{ success: boolean; message: string; isBlocked: boolean }>(`/users/block/${id}`, {});
  }
}
