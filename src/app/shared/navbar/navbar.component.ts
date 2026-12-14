import { Component, HostListener } from '@angular/core';
import { Router } from '@angular/router';
import { Observable } from 'rxjs';
import { AuthService } from '../../core/services/auth.service';
import { TranslationService, Language } from '../../core/services/translation.service';
import { CartService } from '../../core/services/cart.service';
import { User } from '../../core/models/user.model';

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.css']
})
export class NavbarComponent {
  currentUser$: Observable<User | null>;
  currentLang$: Observable<Language>;
  cartCount$: Observable<number>;
  searchQuery = '';
  isMobileMenuOpen = false;
  isScrolled = false;
  isLogoutConfirmOpen = false;

  constructor(
    public authService: AuthService,
    public translationService: TranslationService,
    private cartService: CartService,
    private router: Router
  ) {
    this.currentUser$ = this.authService.currentUser$;
    this.currentLang$ = this.translationService.currentLang$;
    this.cartCount$ = this.cartService.count$;
  }

  submitSearch(event: Event): void {
    event.preventDefault();
    const q = this.searchQuery.trim();
    this.closeMobileMenu();
    this.router.navigate(['/cars'], { queryParams: q ? { search: q } : {} });
  }

  clearSearch(): void {
    this.searchQuery = '';
  }

  @HostListener('window:scroll')
  onWindowScroll(): void {
    this.isScrolled = window.scrollY > 14;
  }

  @HostListener('window:resize')
  onWindowResize(): void {
    if (window.innerWidth > 1024) this.closeMobileMenu();
  }

  toggleMobileMenu(): void {
    this.isMobileMenuOpen = !this.isMobileMenuOpen;
  }

  closeMobileMenu(): void {
    this.isMobileMenuOpen = false;
  }

  toggleLanguage(): void {
    this.translationService.toggleLanguage();
  }

  logout(): void {
    this.authService.logout();
    this.router.navigate(['/home']);
  }

  requestLogout(): void {
    this.isMobileMenuOpen = false;
    this.isLogoutConfirmOpen = true;
  }

  cancelLogout(): void {
    this.isLogoutConfirmOpen = false;
  }

  confirmLogout(): void {
    this.isLogoutConfirmOpen = false;
    this.logout();
  }

  @HostListener('document:keydown.escape')
  onEscape(): void {
    if (this.isLogoutConfirmOpen) this.cancelLogout();
    else if (this.isMobileMenuOpen) this.closeMobileMenu();
  }
}
