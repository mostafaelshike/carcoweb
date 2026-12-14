import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { forkJoin } from 'rxjs';
import { SharedModule } from '../../shared/shared.module';
import { CartService } from '../../core/services/cart.service';
import { AuthService } from '../../core/services/auth.service';
import { OrderService } from '../../core/services/order.service';
import { ToastService } from '../../core/services/toast.service';
import { CartItem } from '../../core/models/cart.model';
import { TranslationService } from '../../core/services/translation.service';

@Component({
  selector: 'app-checkout',
  standalone: true,
  imports: [SharedModule],
  templateUrl: './checkout.component.html',
  styleUrls: ['./checkout.component.css']
})
export class CheckoutComponent implements OnInit {
  checkoutForm!: FormGroup;
  items: CartItem[] = [];
  submitting = false;

  constructor(
    private fb: FormBuilder,
    private cartService: CartService,
    private authService: AuthService,
    private orderService: OrderService,
    private toast: ToastService,
    private router: Router,
    public translation: TranslationService
  ) {}

  ngOnInit(): void {
    this.items = this.cartService.snapshot;
    if (this.items.length === 0) {
      this.router.navigate(['/cart']);
      return;
    }

    const user = this.authService.currentUserValue;
    this.checkoutForm = this.fb.group({
      fullName: [user?.fullName || '', [Validators.required, Validators.minLength(2)]],
      email: [user?.email || '', [Validators.required, Validators.email]],
      phone: ['', [Validators.required, Validators.pattern(/^[0-9+ ]{8,15}$/)]],
      city: ['القاهرة', [Validators.required]],
      address: ['', [Validators.required, Validators.minLength(3)]],
      paymentMethod: ['Cash', Validators.required],
      notes: [''],
      rentStart: [''],
      rentEnd: ['']
    });
  }

  get hasRentalItems(): boolean {
    return this.items.some(item => item.orderType === 'Rent');
  }

  get subtotal(): number {
    return this.items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  }

  fieldError(name: string): string {
    const ctrl = this.checkoutForm.get(name);
    if (!ctrl?.invalid || (!ctrl.touched && !ctrl.dirty)) return '';
    if (ctrl.errors?.['required']) return this.translation.currentLang === 'en' ? 'This field is required.' : 'هذا الحقل مطلوب.';
    if (ctrl.errors?.['email']) return this.translation.currentLang === 'en' ? 'Please enter a valid email.' : 'يرجى إدخال بريد إلكتروني صحيح.';
    if (ctrl.errors?.['pattern']) return this.translation.currentLang === 'en' ? 'Please enter a valid phone number.' : 'يرجى إدخال رقم هاتف صحيح.';
    if (ctrl.errors?.['minlength']) return this.translation.currentLang === 'en' ? 'Value is too short.' : 'القيمة المدخلة قصيرة جداً.';
    return this.translation.currentLang === 'en' ? 'Invalid value.' : 'يرجى التحقق من القيمة.';
  }

  submitCheckout(): void {
    if (this.checkoutForm.invalid) {
      this.checkoutForm.markAllAsTouched();
      return;
    }

    const val = this.checkoutForm.value;
    if (this.hasRentalItems) {
      if (!val.rentStart || !val.rentEnd || new Date(val.rentEnd) <= new Date(val.rentStart)) {
        this.toast.warning(
          this.translation.currentLang === 'en'
            ? 'Please choose a valid rental start and end date.'
            : 'يرجى تحديد تاريخ بدء وانتهاء إيجار صحيحين.'
        );
        return;
      }
    }

    this.submitting = true;
    const requests = this.items.map(item => this.orderService.createOrder({
      productId: item.id,
      productModel: item.modelType,
      orderType: item.orderType,
      price: item.price * item.quantity,
      rentStart: item.orderType === 'Rent' && val.rentStart ? new Date(val.rentStart) : undefined,
      rentEnd: item.orderType === 'Rent' && val.rentEnd ? new Date(val.rentEnd) : undefined,
      payment: {
        method: val.paymentMethod,
        notes: val.notes
      },
      customerDetails: {
        fullName: val.fullName,
        email: val.email,
        phone: val.phone,
        address: val.address,
        city: val.city
      }
    }));

    forkJoin(requests).subscribe({
      next: () => {
        this.submitting = false;
        this.cartService.clearCart();
        this.toast.success(
          this.translation.currentLang === 'en'
            ? 'Your order has been submitted! Track it from your account.'
            : 'تم إرسال طلبك بنجاح! يمكنك متابعة حالته من صفحة حسابك.',
          this.translation.currentLang === 'en' ? 'Order Confirmed' : 'تم تأكيد الطلب'
        );
        this.router.navigate(['/account'], { queryParams: { tab: 'orders' } });
      },
      error: () => {
        this.submitting = false;
      }
    });
  }
}
