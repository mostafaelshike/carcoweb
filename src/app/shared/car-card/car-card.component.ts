import { Component, Input, OnChanges, OnDestroy, SimpleChanges } from '@angular/core';
import { Subscription } from 'rxjs';
import { ToastService } from '../../core/services/toast.service';
import { CarDetailModalService } from '../../core/services/car-detail-modal.service';
import { CartService } from '../../core/services/cart.service';
import { TranslationService } from '../../core/services/translation.service';

@Component({
  selector: 'app-car-card',
  templateUrl: './car-card.component.html',
  styleUrls: ['./car-card.component.css']
})
export class CarCardComponent implements OnChanges, OnDestroy {
  @Input() car: any;
  @Input() modelType: 'Car' | 'Caruser' = 'Car';

  imageFailed = false;
  secondaryImageFailed = false;
  imageLoaded = false;
  inCart = false;

  private cartSub?: Subscription;

  constructor(
    private toast: ToastService,
    private detailModal: CarDetailModalService,
    private cartService: CartService,
    private translation: TranslationService
  ) {}

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['car']) {
      this.imageFailed = false;
      this.secondaryImageFailed = false;
      this.imageLoaded = false;
      this.syncCartState();
    }
  }

  ngOnDestroy(): void {
    this.cartSub?.unsubscribe();
  }

  openDetails(): void {
    if (!this.car?._id) {
      this.toast.error(
        this.translation.currentLang === 'en'
          ? 'Unable to open vehicle details because its ID is missing.'
          : 'تعذر فتح تفاصيل هذه السيارة لعدم توفر رقمها.'
      );
      return;
    }

    this.detailModal.open(this.car._id, this.modelType);
  }

  onCardKeydown(event: KeyboardEvent): void {
    if (event.target !== event.currentTarget) return;
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      this.openDetails();
    }
  }

  addToCart(event: Event): void {
    event.stopPropagation();
    event.preventDefault();

    if (this.isSold) {
      this.toast.info(
        this.translation.currentLang === 'en'
          ? 'This vehicle has already been sold.'
          : 'هذه السيارة تم بيعها بالفعل.'
      );
      return;
    }

    const added = this.cartService.addItem(this.car, this.modelType, 1);
    if (added) {
      const msg = this.translation.currentLang === 'en'
        ? `${this.car.name} added to your cart.`
        : `تمت إضافة «${this.car.name}» إلى سلة الطلبات.`;
      const title = this.translation.currentLang === 'en' ? 'Added to Cart' : 'تمت الإضافة للسلة';
      this.toast.success(msg, title);
    }
  }

  get mainImage(): string {
    const image = this.car?.images?.[0];
    return typeof image === 'string' ? image.trim() : '';
  }

  get secondaryImage(): string {
    const image = this.car?.images?.[1];
    if (typeof image !== 'string') return '';
    const secondary = image.trim();
    return secondary && secondary !== this.mainImage ? secondary : '';
  }

  get vehicleCategory(): string {
    if (this.modelType !== 'Car' || typeof this.car?.type !== 'string') return '';
    const category = this.car.type.trim();
    return ['sale', 'rent', 'trade', 'trade-in', 'trade in'].includes(category.toLowerCase())
      ? ''
      : category;
  }

  get formattedPrice(): string {
    return this.formatCurrency(this.car?.price);
  }

  get formattedOriginalPrice(): string {
    if (!this.hasDiscount) return '';
    return this.formatCurrency(this.car?.originalPrice);
  }

  get hasDiscount(): boolean {
    const price = Number(this.car?.price);
    const original = Number(this.car?.originalPrice);
    return Number.isFinite(price) && Number.isFinite(original) && original > price;
  }

  get discountPercent(): number {
    if (typeof this.car?.discountPercentage === 'number' && this.car.discountPercentage > 0) {
      return Math.round(this.car.discountPercentage);
    }
    if (!this.hasDiscount) return 0;
    const price = Number(this.car.price);
    const original = Number(this.car.originalPrice);
    return Math.round(((original - price) / original) * 100);
  }

  private formatCurrency(value: unknown): string {
    if (value === null || value === undefined || value === '') {
      return this.translation.currentLang === 'en' ? 'On Request' : 'حسب الطلب';
    }
    const num = Number(value);
    if (!Number.isFinite(num)) {
      return this.translation.currentLang === 'en' ? 'On Request' : 'حسب الطلب';
    }
    const locale = this.translation.currentLang === 'en' ? 'en-US' : 'ar-EG';
    return new Intl.NumberFormat(locale, {
      maximumFractionDigits: 0
    }).format(num);
  }

  get carTypeTag(): string {
    const operation = String(this.car?.operationType || this.car?.type || '').trim();
    const normalized = operation.toLowerCase();
    if (['rent', 'إيجار', 'ايجار'].includes(normalized)) return 'carCard.operation.rent';
    if (['trade', 'trade-in', 'trade in', 'swap', 'exchange', 'تبديل', 'تبادل', 'استبدال', 'بدل'].includes(normalized)) {
      return 'carCard.operation.trade';
    }
    if (!operation || ['sale', 'بيع'].includes(normalized)) return 'carCard.operation.sale';
    return operation;
  }

  get operationTypeClass(): string {
    const normalized = String(this.car?.operationType || this.car?.type || '').trim().toLowerCase();
    if (['rent', 'إيجار', 'ايجار'].includes(normalized)) return 'rent';
    if (['trade', 'trade-in', 'trade in', 'swap', 'exchange', 'تبديل', 'تبادل', 'استبدال', 'بدل'].includes(normalized)) {
      return 'trade';
    }
    return 'sale';
  }

  get isRental(): boolean {
    return this.operationTypeClass === 'rent';
  }

  get isSold(): boolean {
    return this.detailModal.isSoldStatus(this.car?.status);
  }

  get statusTag(): string {
    if (this.isSold) return 'carCard.status.sold';
    const status = typeof this.car?.status === 'string' ? this.car.status.trim() : '';
    if (!status || status.toLowerCase() === 'approved' || ['available', 'متاح', 'متاحة', 'متوفر', 'متوفرة'].includes(status.toLowerCase())) {
      return 'carCard.status.available';
    }
    return status;
  }

  get statusClass(): string {
    if (this.isSold) return 'sold';
    if (this.statusTag === 'carCard.status.available') return 'available';
    return 'other';
  }

  onImageLoad(): void {
    this.imageLoaded = true;
  }

  onImageError(): void {
    this.imageFailed = true;
    this.imageLoaded = false;
  }

  onSecondaryImageError(): void {
    this.secondaryImageFailed = true;
  }

  private syncCartState(): void {
    this.cartSub?.unsubscribe();
    const id = this.car?._id;
    if (!id) {
      this.inCart = false;
      return;
    }

    this.inCart = this.cartService.isInCart(id, this.modelType);
    this.cartSub = this.cartService.items$.subscribe((items) => {
      this.inCart = items.some(item => item.id === id && item.modelType === this.modelType);
    });
  }
}
