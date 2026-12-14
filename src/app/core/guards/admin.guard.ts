import { Injectable } from '@angular/core';
import { CanActivate, Router, ActivatedRouteSnapshot, RouterStateSnapshot } from '@angular/router';
import { AuthService } from '../services/auth.service';
import { ToastService } from '../services/toast.service';

@Injectable({
  providedIn: 'root'
})
export class AdminGuard implements CanActivate {
  constructor(
    private authService: AuthService,
    private router: Router,
    private toast: ToastService
  ) {}

  canActivate(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): boolean {
    if (this.authService.isLoggedIn && this.authService.isAdmin) {
      return true;
    }

    this.toast.error('هذه المنطقة مخصصة لإدارة النظام فقط', 'صلاحيات كافية غير متوفرة');
    this.router.navigate(['/home']);
    return false;
  }
}
