import { Injectable } from '@angular/core';
import { BehaviorSubject, map, Observable } from 'rxjs';
import { CartItem } from '../models/cart.model';
import { CarDetailModalService } from './car-detail-modal.service';

@Injectable({
  providedIn: 'root'
})
export class CartService {
  private readonly storageKey = 'carco_cart_v1';
  private readonly itemsSubject = new BehaviorSubject<CartItem[]>(this.loadFromStorage());

  readonly items$: Observable<CartItem[]> = this.itemsSubject.asObservable();
  readonly count$: Observable<number> = this.items$.pipe(
    map(items => items.reduce((sum, item) => sum + item.quantity, 0))
  );
  readonly subtotal$: Observable<number> = this.items$.pipe(
    map(items => items.reduce((sum, item) => sum + item.price * item.quantity, 0))
  );

  constructor(private detailModal: CarDetailModalService) {}

  get snapshot(): CartItem[] {
    return this.itemsSubject.value;
  }

  get totalCount(): number {
    return this.itemsSubject.value.reduce((sum, item) => sum + item.quantity, 0);
  }

  get subtotal(): number {
    return this.itemsSubject.value.reduce((sum, item) => sum + item.price * item.quantity, 0);
  }

  isInCart(id: string, modelType: 'Car' | 'Caruser'): boolean {
    return this.itemsSubject.value.some(item => item.id === id && item.modelType === modelType);
  }

  addItem(car: any, modelType: 'Car' | 'Caruser', quantity = 1): boolean {
    if (!car?._id || this.detailModal.isSoldStatus(car.status)) {
      return false;
    }

    const safeQty = Math.max(1, Math.min(30, Math.floor(Number(quantity) || 1)));
    const operation = String(car?.operationType || car?.type || '').toLowerCase();
    const orderType: 'Sale' | 'Rent' = operation.includes('rent') ? 'Rent' : 'Sale';
    const price = Number(car?.price) || 0;
    const originalPrice = Number(car?.originalPrice);

    const current = [...this.itemsSubject.value];
    const existingIndex = current.findIndex(item => item.id === car._id && item.modelType === modelType);

    if (existingIndex >= 0) {
      const existing = current[existingIndex];
      current[existingIndex] = {
        ...existing,
        price,
        originalPrice: Number.isFinite(originalPrice) && originalPrice > price ? originalPrice : undefined,
        quantity: Math.min(30, existing.quantity + safeQty)
      };
    } else {
      const firstImage = Array.isArray(car?.images) && typeof car.images[0] === 'string'
        ? car.images[0].trim()
        : '';

      current.unshift({
        id: car._id,
        modelType,
        orderType,
        name: car.name || 'CARCO Vehicle',
        price,
        originalPrice: Number.isFinite(originalPrice) && originalPrice > price ? originalPrice : undefined,
        image: firstImage,
        year: car.year,
        transmission: car.transmission,
        fuelType: car.fuelType,
        ownerName: car.ownerName,
        quantity: safeQty,
        addedAt: new Date().toISOString()
      });
    }

    this.commit(current);
    return true;
  }

  updateQuantity(id: string, modelType: 'Car' | 'Caruser', quantity: number): void {
    const safeQty = Math.floor(Number(quantity) || 0);
    if (safeQty <= 0) {
      this.removeItem(id, modelType);
      return;
    }

    const next = this.itemsSubject.value.map(item =>
      item.id === id && item.modelType === modelType
        ? { ...item, quantity: Math.min(30, safeQty) }
        : item
    );
    this.commit(next);
  }

  removeItem(id: string, modelType: 'Car' | 'Caruser'): void {
    const next = this.itemsSubject.value.filter(
      item => !(item.id === id && item.modelType === modelType)
    );
    this.commit(next);
  }

  clearCart(): void {
    this.commit([]);
  }

  private commit(items: CartItem[]): void {
    this.itemsSubject.next(items);
    try {
      localStorage.setItem(this.storageKey, JSON.stringify(items));
    } catch {
      // Ignore storage quota errors cleanly
    }
  }

  private loadFromStorage(): CartItem[] {
    try {
      const raw = localStorage.getItem(this.storageKey);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }
}
