import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiService } from './api.service';
import { Order } from '../models/order.model';

@Injectable({
  providedIn: 'root'
})
export class OrderService {
  constructor(private apiService: ApiService) {}

  createOrder(orderData: Partial<Order>): Observable<Order> {
    return this.apiService.post<Order>('/orders/create', orderData);
  }

  updateOrder(id: string, updateData: Partial<Order>): Observable<Order> {
    return this.apiService.patch<Order>(`/orders/${id}`, updateData);
  }

  getMyOrders(params?: { page?: number; limit?: number }): Observable<Order[]> {
    return this.apiService.get<Order[]>('/orders/my-orders', params);
  }

  getAllOrdersAdmin(params?: { page?: number; limit?: number }): Observable<Order[]> {
    return this.apiService.get<Order[]>('/orders/admin/all', params);
  }

  updateStatusAdmin(id: string, status: string): Observable<Order> {
    return this.apiService.patch<Order>(`/orders/admin/update-status/${id}`, { status });
  }
}
