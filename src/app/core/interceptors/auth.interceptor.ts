import { Injectable } from '@angular/core';
import { HttpInterceptor, HttpRequest, HttpHandler, HttpEvent, HttpErrorResponse } from '@angular/common/http';
import { Observable, switchMap, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { AuthService } from '../services/auth.service';
import { ToastService } from '../services/toast.service';

@Injectable()
export class AuthInterceptor implements HttpInterceptor {
  constructor(private authService: AuthService, private toast: ToastService) {}

  intercept(req: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
    const token = this.authService.getToken;
    let authReq = req;

    if (token) {
      authReq = req.clone({
        setHeaders: {
          Authorization: `Bearer ${token}`
        }
      });
    }

    return next.handle(authReq).pipe(
      catchError((error: HttpErrorResponse) => {
        if (
          error.status === 401 &&
          token &&
          !this.isSessionEndpoint(req.url)
        ) {
          const currentToken = this.authService.getToken;
          if (currentToken && currentToken !== token) {
            return this.retryWithToken(req, next, currentToken);
          }

          if (!this.authService.getRefreshToken) {
            this.authService.clearInvalidSession();
            this.notifyError(error);
            return throwError(() => error);
          }

          return this.authService.refreshSession().pipe(
            switchMap((newToken) => this.retryWithToken(req, next, newToken)),
            catchError((refreshError) => throwError(() => refreshError))
          );
        }

        this.notifyError(error);
        return throwError(() => error);
      })
    );
  }

  private retryWithToken(
    req: HttpRequest<any>,
    next: HttpHandler,
    token: string
  ): Observable<HttpEvent<any>> {
    const retryReq = req.clone({
      setHeaders: { Authorization: `Bearer ${token}` }
    });
    return next.handle(retryReq).pipe(
      catchError((retryError: HttpErrorResponse) => {
        this.notifyError(retryError);
        return throwError(() => retryError);
      })
    );
  }

  private isSessionEndpoint(url: string): boolean {
    return ['/users/login', '/users/register', '/users/refresh'].some(endpoint => url.endsWith(endpoint));
  }

  private notifyError(error: HttpErrorResponse): void {
    let errorMsg = 'حدث خطأ في الاتصال بالخادم';
    if (error.error && error.error.message) {
      errorMsg = error.error.message;
    } else if (error.status === 401) {
      errorMsg = 'انتهت صلاحية الجلسة أو يجب تسجيل الدخول أولاً';
    } else if (error.status === 403) {
      errorMsg = 'عذراً، ليس لديك الصلاحية للقيام بهذا الإجراء';
    }

    if (error.status !== 404) {
      this.toast.error(errorMsg);
    }
  }
}
