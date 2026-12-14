import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { Observable } from 'rxjs';
import { SharedModule } from '../../shared/shared.module';
import { CartService } from '../../core/services/cart.service';
import { CartItem } from '../../core/models/cart.model';
import { CarDetailModalService } from '../../core/services/car-detail-modal.service';
import { ToastService } from '../../core/services/toast.service';
import { TranslationService } from '../../core/services/translation.service';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [SharedModule],
  templateUrl: './cart.component.html',
  styleUrls: ['./cart.component.css']
})
export class CartComponent {
  items$: Observable<CartItem[]>;
  subtotal$: Observable<number>;
  count$: Observable<number>;

  constructor(
    private cartService: CartService,
    private detailModal: CarDetailModalService,
    private toast: ToastService,
    private router: Router,
    public translation: TranslationService
  ) {
    this.items$ = this.cartService.items$;
    this.subtotal$ = this.cartService.subtotal$;
    this.count$ = this.cartService.count$;
  }

  decrement(item: CartItem): void {
    this.cartService.updateQuantity(item.id, item.modelType, item.quantity - 1);
  }

  increment(item: CartItem): void {
    this.cartService.updateQuantity(item.id, item.modelType, item.quantity + 1);
  }

  remove(item: CartItem): void {
    this.cartService.removeItem(item.id, item.modelType);
    this.toast.info(
      this.translation.currentLang === 'en'
        ? `${item.name} removed from cart.`
        : `تمت إزالة «${item.name}» من السلة.`
    );
  }

  clearAll(): void {
    this.cartService.clearCart();
    this.toast.info(
      this.translation.currentLang === 'en'
        ? 'Your cart has been cleared.'
        : 'تم إفراغ سلة الطلبات.'
    );
  }

  openDetails(item: CartItem): void {
    this.detailModal.open(item.id, item.modelType);
  }

  proceedToCheckout(): void {
    this.router.navigate(['/checkout']);
  }

  trackItem(_index: number, item: CartItem): string {
    return `${item.modelType}-${item.id}`;
  }
}
