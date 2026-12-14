import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

export interface CarDetailModalRequest {
  id: string;
  modelType: 'Car' | 'Caruser';
}

@Injectable({
  providedIn: 'root'
})
export class CarDetailModalService {
  private readonly requestSubject = new BehaviorSubject<CarDetailModalRequest | null>(null);
  readonly request$: Observable<CarDetailModalRequest | null> = this.requestSubject.asObservable();

  open(id: string, modelType: 'Car' | 'Caruser'): void {
    this.requestSubject.next({ id, modelType });
  }

  close(): void {
    this.requestSubject.next(null);
  }

  isSoldStatus(status: unknown): boolean {
    if (typeof status !== 'string') return false;

    return ['sold', 'sold out', 'sold-out', 'sold_out', 'soldout', 'تم البيع', 'تم بيعه', 'مباع', 'مباعة', 'مباعه']
      .includes(status.trim().toLowerCase());
  }
}
