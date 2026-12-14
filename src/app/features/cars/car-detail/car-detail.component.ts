import { Component, ElementRef, Input, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { SharedModule } from '../../../shared/shared.module';
import { Subscription } from 'rxjs';
import { ActivatedRoute, Router } from '@angular/router';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { CarService } from '../../../core/services/car.service';
import { CaruserService } from '../../../core/services/caruser.service';
import { OrderService } from '../../../core/services/order.service';
import { AuthService } from '../../../core/services/auth.service';
import { ToastService } from '../../../core/services/toast.service';
import { CarDetailModalService } from '../../../core/services/car-detail-modal.service';
import { CartService } from '../../../core/services/cart.service';
import { TranslationService } from '../../../core/services/translation.service';

@Component({
  selector: 'app-car-detail',
  standalone: true,
  imports: [SharedModule],
  templateUrl: './car-detail.component.html',
  styleUrls: ['./car-detail.component.css']
})
export class CarDetailComponent implements OnInit, OnDestroy {
  @Input() modalHost = false;
  @ViewChild('modalCloseButton') modalCloseButton?: ElementRef<HTMLButtonElement>;
  @ViewChild('modalDialog') modalDialog?: ElementRef<HTMLElement>;

  carId!: string;
  modelType: 'Car' | 'Caruser' = 'Car';
  carData: any = null;
  relatedCars: any[] = [];
  loading = true;
  detailError = '';
  isModalOpen = false;

  // Media Gallery
  selectedImage = '';
  detailImageFailed = false;
  detailImageLoaded = false;

  // Quantity / Rental Days
  quantity = 1;

  // Instant Booking Modal & Form
  isBookingModalOpen = false;
  bookingForm!: FormGroup;
  submittingOrder = false;

  private routeSubscription?: Subscription;
  private modalSubscription?: Subscription;
  private detailLoadSubscription?: Subscription;
  private relatedSubscription?: Subscription;
  private previousFocus: HTMLElement | null = null;
  private previousBodyOverflow = '';

  private readonly onDocumentKeydown = (event: KeyboardEvent): void => {
    if (event.key === 'Escape' && this.isModalOpen) {
      event.preventDefault();
      if (this.isBookingModalOpen) {
        this.closeBookingModal();
      } else {
        this.closeDetailModal();
      }
    }
  };

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private fb: FormBuilder,
    private carService: CarService,
    private caruserService: CaruserService,
    private orderService: OrderService,
    public authService: AuthService,
    private toast: ToastService,
    private detailModal: CarDetailModalService,
    private cartService: CartService,
    public translation: TranslationService
  ) {}

  ngOnInit(): void {
    this.initBookingForm();

    if (this.modalHost) {
      this.modalSubscription = this.detailModal.request$.subscribe((request) => {
        if (request) {
          this.openDetailModal(request.id, request.modelType);
        } else {
          this.dismissDetailModal();
        }
      });
      return;
    }

    this.routeSubscription = this.route.params.subscribe((params) => {
      this.carId = params['id'];
      this.modelType = params['type'] === 'Caruser' ? 'Caruser' : 'Car';
      this.loadCarDetail();
    });
  }

  ngOnDestroy(): void {
    this.routeSubscription?.unsubscribe();
    this.modalSubscription?.unsubscribe();
    this.detailLoadSubscription?.unsubscribe();
    this.relatedSubscription?.unsubscribe();
    if (this.isModalOpen) {
      this.releaseModalEnvironment(false);
    }
  }

  initBookingForm(): void {
    const user = this.authService.currentUserValue;
    this.bookingForm = this.fb.group({
      fullName: [user?.fullName || '', [Validators.required, Validators.minLength(2)]],
      email: [user?.email || '', [Validators.required, Validators.email]],
      phone: ['', [Validators.required, Validators.pattern(/^[0-9+ ]{8,15}$/)]],
      address: ['', [Validators.required, Validators.minLength(3)]],
      city: ['القاهرة'],
      paymentMethod: ['Cash', Validators.required],
      notes: [''],
      rentStart: [''],
      rentEnd: ['']
    });
  }

  loadCarDetail(): void {
    this.detailLoadSubscription?.unsubscribe();
    this.relatedSubscription?.unsubscribe();
    this.loading = true;
    this.detailError = '';
    this.carData = null;
    this.relatedCars = [];
    this.selectedImage = '';
    this.detailImageFailed = false;
    this.detailImageLoaded = false;
    this.quantity = 1;

    if (!this.carId) {
      this.detailError = 'تعذر تحميل تفاصيل السيارة لعدم توفر رقمها.';
      this.loading = false;
      return;
    }

    if (this.modelType === 'Car') {
      this.detailLoadSubscription = this.carService.getCarById(this.carId).subscribe({
        next: (res) => {
          if (res.success && res.car) {
            this.carData = res.car;
            this.selectedImage = this.carData.images?.[0] || '';
            if (!this.modalHost) this.loadRelatedCars();
          } else {
            this.detailError = res.message || 'تعذر العثور على تفاصيل السيارة.';
          }
          this.loading = false;
        },
        error: (error) => {
          this.detailError = error?.error?.message || 'تعذر تحميل تفاصيل السيارة حالياً. حاول مرة أخرى.';
          this.loading = false;
        }
      });
    } else {
      this.detailLoadSubscription = this.caruserService.getCarById(this.carId).subscribe({
        next: (car) => {
          this.carData = car;
          this.selectedImage = this.carData.images?.[0] || '';
          if (!this.modalHost) this.loadRelatedCars();
          this.loading = false;
        },
        error: (error) => {
          this.detailError = error?.error?.message || 'تعذر تحميل تفاصيل السيارة حالياً. حاول مرة أخرى.';
          this.loading = false;
        }
      });
    }
  }

  private loadRelatedCars(): void {
    if (this.modelType === 'Car') {
      this.relatedSubscription = this.carService.getAllCars({ limit: 4 }).subscribe({
        next: (res) => {
          this.relatedCars = (res.cars || []).filter(c => c._id !== this.carId).slice(0, 3);
        }
      });
    } else {
      this.relatedSubscription = this.caruserService.getAllForSale({ limit: 4 }).subscribe({
        next: (cars) => {
          this.relatedCars = (cars || []).filter(c => c._id !== this.carId).slice(0, 3);
        }
      });
    }
  }

  private openDetailModal(id: string, modelType: 'Car' | 'Caruser'): void {
    if (!this.isModalOpen) {
      this.previousFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;
      this.previousBodyOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      document.addEventListener('keydown', this.onDocumentKeydown);
    }

    this.isModalOpen = true;
    this.carId = id;
    this.modelType = modelType;
    this.isBookingModalOpen = false;
    this.loadCarDetail();
    window.setTimeout(() => {
      this.modalCloseButton?.nativeElement.focus();
      const scrollContent = this.modalDialog?.nativeElement.querySelector<HTMLElement>(
        '.detail-page, .detail-container'
      );
      if (scrollContent) scrollContent.scrollTop = 0;
    });
  }

  private dismissDetailModal(): void {
    if (!this.isModalOpen) return;

    this.isModalOpen = false;
    this.isBookingModalOpen = false;
    this.detailLoadSubscription?.unsubscribe();
    this.releaseModalEnvironment(true);
  }

  private releaseModalEnvironment(restoreFocus: boolean): void {
    document.removeEventListener('keydown', this.onDocumentKeydown);
    document.body.style.overflow = this.previousBodyOverflow;

    if (restoreFocus && this.previousFocus?.isConnected) {
      this.previousFocus.focus();
    }
    this.previousFocus = null;
  }

  closeDetailModal(): void {
    if (this.modalHost) {
      this.detailModal.close();
    }
  }

  openFullPage(): void {
    const id = this.carId;
    const type = this.modelType;
    this.closeDetailModal();
    this.router.navigate(['/cars', type, id]);
  }

  onModalBackdropClick(): void {
    this.closeDetailModal();
  }

  selectImage(image: string): void {
    if (image === this.selectedImage) return;
    this.selectedImage = image;
    this.detailImageFailed = false;
    this.detailImageLoaded = false;
  }

  get galleryImages(): string[] {
    const images = Array.isArray(this.carData?.images) ? this.carData.images : [];
    return images.filter((image: unknown): image is string => typeof image === 'string' && image.trim().length > 0);
  }

  get currentImageIndex(): number {
    const index = this.galleryImages.indexOf(this.selectedImage);
    return index >= 0 ? index : 0;
  }

  selectAdjacentImage(step: number): void {
    const images = this.galleryImages;
    if (images.length < 2) return;
    const nextIndex = (this.currentImageIndex + step + images.length) % images.length;
    this.selectImage(images[nextIndex]);
  }

  decrementQuantity(): void {
    if (this.quantity > 1) this.quantity--;
  }

  incrementQuantity(): void {
    if (this.quantity < 30) this.quantity++;
  }

  get inCart(): boolean {
    return this.carId ? this.cartService.isInCart(this.carId, this.modelType) : false;
  }

  addToCart(): void {
    if (!this.carData || this.isSold) return;
    const added = this.cartService.addItem(this.carData, this.modelType, this.quantity);
    if (added) {
      const msg = this.translation.currentLang === 'en'
        ? `${this.carData.name} (${this.quantity}) added to your cart.`
        : `تمت إضافة «${this.carData.name}» (${this.quantity}) إلى سلة الطلبات.`;
      const title = this.translation.currentLang === 'en' ? 'Added to Cart' : 'تمت الإضافة للسلة';
      this.toast.success(msg, title);
    }
  }

  openBookingModal(): void {
    if (this.isSold) {
      this.toast.info('هذه السيارة تم بيعها بالفعل.');
      return;
    }

    if (!this.authService.isLoggedIn) {
      this.toast.warning('يرجى تسجيل الدخول لإتمام عملية الشراء/الإيجار');
      this.closeDetailModal();
      this.router.navigate(['/auth/login'], { queryParams: { returnUrl: `/cars/${this.modelType}/${this.carId}` } });
      return;
    }

    const user = this.authService.currentUserValue;
    if (user && !this.bookingForm.get('fullName')?.value) {
      this.bookingForm.patchValue({ fullName: user.fullName, email: user.email });
    }
    this.isBookingModalOpen = true;
  }

  closeBookingModal(): void {
    this.isBookingModalOpen = false;
  }

  get isRental(): boolean {
    const type = this.carData?.operationType || this.carData?.type || '';
    return type.toLowerCase().includes('rent');
  }

  get isSold(): boolean {
    return this.detailModal.isSoldStatus(this.carData?.status);
  }

  get hasDiscount(): boolean {
    const price = Number(this.carData?.price);
    const original = Number(this.carData?.originalPrice);
    return Number.isFinite(price) && Number.isFinite(original) && original > price;
  }

  get discountPercent(): number {
    if (typeof this.carData?.discountPercentage === 'number' && this.carData.discountPercentage > 0) {
      return Math.round(this.carData.discountPercentage);
    }
    if (!this.hasDiscount) return 0;
    return Math.round(((Number(this.carData.originalPrice) - Number(this.carData.price)) / Number(this.carData.originalPrice)) * 100);
  }

  get calculatedTotalPrice(): number {
    if (!this.carData?.price) return 0;
    if (!this.isRental) return this.carData.price * this.quantity;

    const start = this.bookingForm?.get('rentStart')?.value;
    const end = this.bookingForm?.get('rentEnd')?.value;
    if (start && end) {
      const d1 = new Date(start);
      const d2 = new Date(end);
      const diffTime = Math.abs(d2.getTime() - d1.getTime());
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) || 1;
      return diffDays * this.carData.price;
    }
    return this.carData.price * this.quantity;
  }

  submitOrder(): void {
    if (this.bookingForm.invalid) {
      this.bookingForm.markAllAsTouched();
      return;
    }

    const formVal = this.bookingForm.value;
    if (this.isRental && (!formVal.rentStart || !formVal.rentEnd || new Date(formVal.rentEnd) <= new Date(formVal.rentStart))) {
      this.toast.warning('يرجى تحديد تاريخ بدء ونهاية إيجار صحيحين.');
      return;
    }

    this.submittingOrder = true;

    const orderPayload = {
      productId: this.carId,
      productModel: this.modelType,
      orderType: (this.isRental ? 'Rent' : 'Sale') as 'Rent' | 'Sale',
      price: this.calculatedTotalPrice,
      rentStart: formVal.rentStart ? new Date(formVal.rentStart) : undefined,
      rentEnd: formVal.rentEnd ? new Date(formVal.rentEnd) : undefined,
      payment: {
        method: formVal.paymentMethod,
        notes: formVal.notes
      },
      customerDetails: {
        fullName: formVal.fullName,
        email: formVal.email,
        phone: formVal.phone,
        address: formVal.address,
        city: formVal.city
      }
    };

    this.orderService.createOrder(orderPayload).subscribe({
      next: () => {
        this.submittingOrder = false;
        this.closeBookingModal();
        this.closeDetailModal();
        this.toast.success('تم إرسال طلبك بنجاح! يمكنك متابعته من صفحة حسابك.', 'طلب ناجح');
        this.router.navigate(['/account']);
      },
      error: () => {
        this.submittingOrder = false;
      }
    });
  }
}
