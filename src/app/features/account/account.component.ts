import { HttpErrorResponse } from '@angular/common/http';
import { Component, HostListener, OnDestroy, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { Observable, Subscription, finalize } from 'rxjs';
import { SharedModule } from '../../shared/shared.module';
import { AuthService } from '../../core/services/auth.service';
import { CaruserService } from '../../core/services/caruser.service';
import { OrderService } from '../../core/services/order.service';
import { CarDetailModalService } from '../../core/services/car-detail-modal.service';
import { ToastService } from '../../core/services/toast.service';
import { Caruser } from '../../core/models/caruser.model';
import { Order } from '../../core/models/order.model';
import { User } from '../../core/models/user.model';

type AccountTab = 'listings' | 'orders';

@Component({
  selector: 'app-account',
  standalone: true,
  imports: [SharedModule],
  templateUrl: './account.component.html',
  styleUrls: ['./account.component.css']
})
export class AccountComponent implements OnInit, OnDestroy {
  readonly pageSize = 10;
  readonly popularFeatures = [
    'فتحة سقف بانوراما',
    'كاميرا 360 درجة',
    'شاشة لمس',
    'مقاعد جلد',
    'مثبت سرعة',
    'حساسات ركن',
    'دخول وتشغيل ذكي',
    'إضاءة LED',
    'شاحن لاسلكي',
    'نظام ملاحة',
    'نظام صوتي فاخر'
  ];
  readonly fuelTypes = ['بنزين', 'هايبرد', 'كهربائي', 'ديزل'];
  readonly transmissions = ['أوتوماتيك', 'يدوي', 'CVT', 'ثنائي التعشيق'];
  readonly conditions = ['فابريكا بالكامل', 'فابريكا دواخل', 'رش نظافة خارجي', 'مستعمل بحالة ممتازة'];
  readonly colors = ['أسود', 'أبيض مرواريد', 'رمادي غامق', 'فضي معدني', 'أزرق ملكي', 'أحمر قرمزي', 'كحلي', 'برونزي'];

  activeTab: AccountTab = 'listings';
  currentUser: User | null = null;

  // My Listings
  cars: Caruser[] = [];
  page = 1;
  hasNextPage = false;
  loadingCars = false;
  loadError = '';

  // My Orders
  orders: Order[] = [];
  loadingOrders = false;
  ordersError = '';
  editingOrder: Order | null = null;
  editOrderForm: FormGroup;
  savingOrder = false;

  // Car Modal
  modalOpen = false;
  submitting = false;
  deletingCarId: string | null = null;
  carPendingDeletion: Caruser | null = null;
  deleteError = '';
  isEditing = false;
  editingCarId: string | null = null;
  carForm: FormGroup;
  existingImages: string[] = [];
  selectedFiles: File[] = [];
  imagePreviews: string[] = [];
  selectedFeatures: string[] = [];
  customFeature = '';
  imageError = '';
  formError = '';
  fieldErrors: Record<string, string> = {};

  private carsSubscription?: Subscription;
  private ordersSubscription?: Subscription;
  private querySubscription?: Subscription;
  private previousBodyOverflow = '';

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    private auth: AuthService,
    private caruserService: CaruserService,
    private orderService: OrderService,
    private carDetails: CarDetailModalService,
    private toast: ToastService
  ) {
    this.currentUser = this.auth.currentUserValue;
    this.carForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(150)]],
      price: ['', [Validators.required, Validators.min(0)]],
      type: ['Sale', Validators.required],
      year: [new Date().getFullYear(), [Validators.required, Validators.min(1886), Validators.max(2100)]],
      kilometers: [0, Validators.min(0)],
      horsepower: [180, [Validators.min(1), Validators.max(5000)]],
      engineCapacity: [1.6, [Validators.min(0), Validators.max(20)]],
      fuelType: ['بنزين', Validators.required],
      transmission: ['أوتوماتيك', Validators.required],
      factoryCondition: ['فابريكا بالكامل', Validators.required],
      color: ['أسود'],
      doors: [4, [Validators.min(1), Validators.max(10)]],
      modification: [''],
      description: [''],
      ownerName: [this.currentUser?.fullName || '', [Validators.required, Validators.minLength(2), Validators.maxLength(100)]],
      ownerPhone: ['', [Validators.required, Validators.minLength(5), Validators.maxLength(30)]],
      ownerEmail: [this.currentUser?.email || '', Validators.email],
      ownerAddress: ['']
    });

    this.editOrderForm = this.fb.group({
      fullName: ['', [Validators.required, Validators.minLength(2)]],
      email: ['', [Validators.required, Validators.email]],
      phone: ['', [Validators.required, Validators.minLength(5)]],
      address: ['', [Validators.required, Validators.minLength(3)]],
      city: ['']
    });
  }

  isSold(car: Caruser): boolean {
    return this.carDetails.isSoldStatus(car.status);
  }

  carStatusLabel(car: Caruser): string {
    if (!car.isApproved) return 'قيد المراجعة';
    return this.isSold(car) ? 'تم البيع' : 'منشور';
  }

  ngOnInit(): void {
    this.loadCars();
    this.loadOrders();

    this.querySubscription = this.route.queryParamMap.subscribe(params => {
      if (params.get('tab') === 'orders') {
        this.activeTab = 'orders';
      }
      if (params.get('addCar') === '1') {
        this.activeTab = 'listings';
        this.openAddCarModal();
        this.clearAddCarQueryParameter();
      }
    });
  }

  setTab(tab: AccountTab): void {
    this.activeTab = tab;
    if (tab === 'orders' && this.orders.length === 0 && !this.loadingOrders) {
      this.loadOrders();
    }
  }

  loadCars(): void {
    this.carsSubscription?.unsubscribe();
    this.loadingCars = true;
    this.loadError = '';
    this.cars = [];
    this.hasNextPage = false;
    this.carsSubscription = this.caruserService.getMyCars({
      page: this.page,
      limit: this.pageSize + 1
    }).pipe(finalize(() => this.loadingCars = false)).subscribe({
      next: cars => {
        this.cars = cars.slice(0, this.pageSize);
        this.hasNextPage = cars.length > this.pageSize;
      },
      error: error => {
        this.loadError = error?.error?.message || 'تعذر تحميل إعلانات سياراتك. حاول مرة أخرى.';
      }
    });
  }

  loadOrders(): void {
    this.ordersSubscription?.unsubscribe();
    this.loadingOrders = true;
    this.ordersError = '';
    this.ordersSubscription = this.orderService.getMyOrders({ page: 1, limit: 25 })
      .pipe(finalize(() => this.loadingOrders = false))
      .subscribe({
        next: orders => {
          this.orders = Array.isArray(orders) ? orders : [];
        },
        error: error => {
          this.ordersError = error?.error?.message || 'تعذر تحميل طلباتك حالياً.';
        }
      });
  }

  orderProductName(order: Order): string {
    if (order.productId && typeof order.productId === 'object' && 'name' in order.productId) {
      return order.productId.name || 'سيارة CARCO';
    }
    return 'سيارة CARCO';
  }

  orderProductImage(order: Order): string {
    if (order.productId && typeof order.productId === 'object' && 'images' in order.productId) {
      return order.productId.images?.[0] || '';
    }
    return '';
  }

  canEditOrder(order: Order): boolean {
    return order.status === 'pending' || order.status === 'cancelled';
  }

  openOrderProduct(order: Order): void {
    const id = typeof order.productId === 'string' ? order.productId : order.productId?._id;
    if (id) {
      this.carDetails.open(id, order.productModel);
    }
  }

  openEditOrderModal(order: Order): void {
    if (!order._id || !this.canEditOrder(order)) return;
    this.editingOrder = order;
    this.editOrderForm.patchValue({
      fullName: order.customerDetails?.fullName || '',
      email: order.customerDetails?.email || '',
      phone: order.customerDetails?.phone || '',
      address: order.customerDetails?.address || '',
      city: order.customerDetails?.city || ''
    });
    this.lockPageScroll();
  }

  closeEditOrderModal(): void {
    if (this.savingOrder) return;
    this.editingOrder = null;
    this.restorePageScroll();
  }

  saveOrderUpdate(): void {
    if (!this.editingOrder?._id || this.editOrderForm.invalid) {
      this.editOrderForm.markAllAsTouched();
      return;
    }

    this.savingOrder = true;
    this.orderService.updateOrder(this.editingOrder._id, {
      customerDetails: this.editOrderForm.value
    }).pipe(finalize(() => this.savingOrder = false)).subscribe({
      next: () => {
        this.toast.success('تم تحديث بيانات الطلب بنجاح.');
        this.editingOrder = null;
        this.restorePageScroll();
        this.loadOrders();
      }
    });
  }

  changePage(direction: -1 | 1): void {
    const nextPage = this.page + direction;
    if (this.loadingCars || nextPage < 1 || (direction > 0 && !this.hasNextPage)) return;
    this.page = nextPage;
    this.loadCars();
  }

  browseCars(): void {
    this.router.navigate(['/cars/showroom']);
  }

  openAddCarModal(): void {
    this.isEditing = false;
    this.editingCarId = null;
    this.carForm.reset({
      name: '',
      price: '',
      type: 'Sale',
      year: new Date().getFullYear(),
      kilometers: 0,
      horsepower: 180,
      engineCapacity: 1.6,
      fuelType: 'بنزين',
      transmission: 'أوتوماتيك',
      factoryCondition: 'فابريكا بالكامل',
      color: 'أسود',
      doors: 4,
      modification: '',
      description: '',
      ownerName: this.currentUser?.fullName || '',
      ownerPhone: '',
      ownerEmail: this.currentUser?.email || '',
      ownerAddress: ''
    });
    this.existingImages = [];
    this.selectedFiles = [];
    this.imagePreviews = [];
    this.selectedFeatures = [];
    this.customFeature = '';
    this.fieldErrors = {};
    this.imageError = '';
    this.formError = '';
    this.modalOpen = true;
    this.lockPageScroll();
  }

  openEditCarModal(car: Caruser): void {
    if (!car._id || !this.cars.some(item => item._id === car._id)) return;
    this.isEditing = true;
    this.editingCarId = car._id;
    this.carForm.patchValue({
      name: car.name,
      price: car.price,
      type: car.type || 'Sale',
      year: car.year || new Date().getFullYear(),
      kilometers: car.kilometers ?? 0,
      horsepower: car.horsepower ?? 180,
      engineCapacity: car.engineCapacity !== undefined && car.engineCapacity > 20
        ? car.engineCapacity / 1000
        : car.engineCapacity ?? 1.6,
      fuelType: car.fuelType || 'بنزين',
      transmission: car.transmission || 'أوتوماتيك',
      factoryCondition: car.factoryCondition || 'فابريكا بالكامل',
      color: car.color || 'أسود',
      doors: car.doors ?? 4,
      modification: car.modification || '',
      description: car.description || '',
      ownerName: car.ownerName || this.currentUser?.fullName || '',
      ownerPhone: car.ownerPhone || '',
      ownerEmail: car.ownerEmail || this.currentUser?.email || '',
      ownerAddress: typeof car.ownerAddress === 'string' ? car.ownerAddress : ''
    });
    this.existingImages = [...(car.images || [])];
    this.selectedFiles = [];
    this.imagePreviews = [];
    this.selectedFeatures = [...(car.features || [])];
    this.customFeature = '';
    this.fieldErrors = {};
    this.imageError = '';
    this.formError = '';
    this.modalOpen = true;
    this.lockPageScroll();
  }

  closeModal(): void {
    if (this.submitting) return;
    this.modalOpen = false;
    this.restorePageScroll();
  }

  submitCar(): void {
    this.fieldErrors = {};
    this.formError = '';
    if (this.carForm.invalid) {
      this.carForm.markAllAsTouched();
      return;
    }
    if (this.existingImages.length + this.selectedFiles.length === 0) {
      this.imageError = 'أضف صورة واحدة على الأقل للسيارة.';
      return;
    }

    this.imageError = '';
    this.submitting = true;
    const values = this.carForm.getRawValue();
    const formData = new FormData();
    const fields = [
      'name', 'price', 'type', 'year', 'kilometers', 'horsepower', 'engineCapacity',
      'fuelType', 'transmission', 'factoryCondition', 'color', 'doors', 'modification', 'description',
      'ownerName', 'ownerPhone'
    ];
    for (const field of fields) {
      const value = values[field];
      if (value !== null && value !== undefined && value !== '') {
        formData.append(field, String(value));
      }
    }
    if (values.ownerEmail) formData.append('ownerEmail', values.ownerEmail);
    if (values.ownerAddress) formData.append('ownerAddress', values.ownerAddress);
    formData.append('features', JSON.stringify(this.selectedFeatures));
    if (this.isEditing) formData.append('existingImages', JSON.stringify(this.existingImages));
    this.selectedFiles.forEach(file => formData.append('images', file));

    const request: Observable<unknown> = this.isEditing && this.editingCarId
      ? this.caruserService.updateCarUser(this.editingCarId, formData)
      : this.caruserService.createCarUser(formData);
    request.pipe(finalize(() => this.submitting = false)).subscribe({
      next: () => {
        this.toast.success(
          this.isEditing
            ? 'تم تحديث الإعلان، وسيعود للمراجعة قبل نشره.'
            : 'تم إرسال إعلانك للمراجعة بنجاح.'
        );
        if (!this.isEditing) this.page = 1;
        this.modalOpen = false;
        this.restorePageScroll();
        this.loadCars();
      },
      error: error => this.applyServerErrors(error)
    });
  }

  requestDeleteCar(car: Caruser): void {
    if (!car._id || !this.cars.some(item => item._id === car._id) || this.deletingCarId) return;
    this.carPendingDeletion = car;
    this.deleteError = '';
  }

  cancelDeleteCar(): void {
    if (this.deletingCarId) return;
    this.carPendingDeletion = null;
    this.deleteError = '';
  }

  confirmDeleteCar(): void {
    const car = this.carPendingDeletion;
    if (!car?._id || this.deletingCarId) return;
    this.deletingCarId = car._id;
    this.caruserService.deleteCarUser(car._id).pipe(
      finalize(() => this.deletingCarId = null)
    ).subscribe({
      next: () => {
        this.carPendingDeletion = null;
        this.toast.success('تم حذف إعلان السيارة.');
        if (this.cars.length === 1 && this.page > 1) this.page--;
        this.loadCars();
      },
      error: error => {
        this.deleteError = error?.error?.message || 'تعذر حذف الإعلان.';
      }
    });
  }

  onImagesSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    const files = input.files ? Array.from(input.files) : [];
    if (!files.length) return;

    const maxAllowed = 5 - this.existingImages.length - this.selectedFiles.length;
    const allowedTypes = ['image/jpeg', 'image/png', 'image/webp'];
    const maxFileSize = 10 * 1024 * 1024;
    if (files.some(file => !allowedTypes.includes(file.type) || file.size > maxFileSize)) {
      input.value = '';
      this.imageError = 'استخدم صور JPG أو PNG أو WebP، بحجم لا يتجاوز 10 ميجابايت للصورة.';
      return;
    }
    if (files.length > maxAllowed) {
      input.value = '';
      this.imageError = `يمكنك إضافة ${Math.max(maxAllowed, 0)} صورة أخرى كحد أقصى.`;
      return;
    }

    this.imageError = '';
    for (const file of files) {
      this.selectedFiles.push(file);
      const previewIndex = this.imagePreviews.length;
      this.imagePreviews.push('');
      const reader = new FileReader();
      reader.onload = () => this.imagePreviews[previewIndex] = String(reader.result || '');
      reader.readAsDataURL(file);
    }
    input.value = '';
  }

  removeNewImage(index: number): void {
    this.selectedFiles.splice(index, 1);
    this.imagePreviews.splice(index, 1);
  }

  removeExistingImage(index: number): void {
    this.existingImages.splice(index, 1);
  }

  toggleFeature(feature: string): void {
    this.selectedFeatures = this.selectedFeatures.includes(feature)
      ? this.selectedFeatures.filter(item => item !== feature)
      : [...this.selectedFeatures, feature];
  }

  addCustomFeature(): void {
    const feature = this.customFeature.trim();
    if (feature && !this.selectedFeatures.includes(feature)) {
      this.selectedFeatures = [...this.selectedFeatures, feature];
      this.customFeature = '';
    }
  }

  removeFeature(feature: string): void {
    this.selectedFeatures = this.selectedFeatures.filter(item => item !== feature);
  }

  fieldError(field: string): string {
    if (this.fieldErrors[field]) return this.fieldErrors[field];
    const control = this.carForm.get(field);
    if (!control?.invalid || (!control.touched && !control.dirty)) return '';
    if (control.errors?.['required']) return 'هذا الحقل مطلوب.';
    if (control.errors?.['minlength']) return 'القيمة أقصر من الحد المسموح.';
    if (control.errors?.['maxlength']) return 'القيمة أطول من الحد المسموح.';
    if (control.errors?.['email']) return 'أدخل بريدًا إلكترونيًا صحيحًا.';
    if (control.errors?.['min']) return 'القيمة أقل من الحد المسموح.';
    if (control.errors?.['max']) return 'القيمة أكبر من الحد المسموح.';
    return 'تحقق من القيمة المدخلة.';
  }

  clearFieldError(field: string): void {
    delete this.fieldErrors[field];
    this.formError = '';
  }

  private applyServerErrors(error: HttpErrorResponse): void {
    const validationErrors = error?.error?.errors;
    if (Array.isArray(validationErrors)) {
      for (const item of validationErrors) {
        const field = item?.field || item?.path;
        const message = item?.message || item?.msg;
        if (typeof field === 'string' && typeof message === 'string' && this.carForm.get(field)) {
          this.fieldErrors[field] = message;
        } else if (field === 'images' && typeof message === 'string') {
          this.imageError = message;
        } else if (typeof message === 'string') {
          this.formError = message;
        }
      }
    }
    if (!this.formError && Object.keys(this.fieldErrors).length === 0 && !this.imageError) {
      const message = error?.error?.message || 'تعذر حفظ الإعلان. حاول مرة أخرى.';
      if (/صورة|صور|image|file/i.test(message)) this.imageError = message;
      else this.formError = message;
    }
  }

  private lockPageScroll(): void {
    this.previousBodyOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
  }

  private restorePageScroll(): void {
    document.body.style.overflow = this.previousBodyOverflow;
  }

  private clearAddCarQueryParameter(): void {
    this.router.navigate([], {
      relativeTo: this.route,
      queryParams: { addCar: null },
      queryParamsHandling: 'merge',
      replaceUrl: true
    });
  }

  @HostListener('document:keydown.escape')
  onEscape(): void {
    if (this.carPendingDeletion) this.cancelDeleteCar();
    else if (this.editingOrder) this.closeEditOrderModal();
    else if (this.modalOpen) this.closeModal();
  }

  ngOnDestroy(): void {
    this.carsSubscription?.unsubscribe();
    this.ordersSubscription?.unsubscribe();
    this.querySubscription?.unsubscribe();
    this.restorePageScroll();
  }
}
