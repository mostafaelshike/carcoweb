import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { ToastMessage, ToastType } from '../models/toast.model';

@Injectable({
  providedIn: 'root'
})
export class ToastService {
  private toastsSubject = new BehaviorSubject<ToastMessage[]>([]);
  public toasts$: Observable<ToastMessage[]> = this.toastsSubject.asObservable();

  show(title: string, message: string, type: ToastType = 'info', duration: number = 4000): void {
    const id = Math.random().toString(36).substring(2, 9);
    const toast: ToastMessage = { id, title, message, type, duration };

    const currentToasts = this.toastsSubject.value;
    this.toastsSubject.next([...currentToasts, toast]);

    if (duration > 0) {
      setTimeout(() => this.remove(id), duration);
    }
  }

  success(message: string, title: string = 'نجاح'): void {
    this.show(title, message, 'success');
  }

  error(message: string, title: string = 'خطأ'): void {
    this.show(title, message, 'error', 5000);
  }

  warning(message: string, title: string = 'تنبيه'): void {
    this.show(title, message, 'warning');
  }

  info(message: string, title: string = 'معلومات'): void {
    this.show(title, message, 'info');
  }

  remove(id: string): void {
    const filtered = this.toastsSubject.value.filter(t => t.id !== id);
    this.toastsSubject.next(filtered);
  }
}
