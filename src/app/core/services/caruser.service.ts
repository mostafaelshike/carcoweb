import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiService } from './api.service';
import { Caruser } from '../models/caruser.model';

@Injectable({
  providedIn: 'root'
})
export class CaruserService {
  constructor(private apiService: ApiService) {}

  // Public approved user cars
  getAllForSale(params?: { page?: number; limit?: number; q?: string; type?: string; sort?: string; direction?: string }): Observable<Caruser[]> {
    return this.apiService.get<Caruser[]>('/carsuser/all-for-sale', params);
  }

  // Single car details
  getCarById(id: string): Observable<Caruser> {
    return this.apiService.get<Caruser>(`/carsuser/${id}`);
  }

  // Create new user car listing
  createCarUser(formData: FormData): Observable<{ message: string }> {
    return this.apiService.post<{ message: string }>('/carsuser', formData);
  }

  // User's own cars
  getMyCars(params?: { page?: number; limit?: number }): Observable<Caruser[]> {
    return this.apiService.get<Caruser[]>('/carsuser/my/cars', params);
  }

  // Update user car
  updateCarUser(id: string, formData: FormData): Observable<Caruser> {
    return this.apiService.put<Caruser>(`/carsuser/${id}`, formData);
  }

  // Delete user car (Owner or Admin)
  deleteCarUser(id: string): Observable<{ success: boolean; message: string }> {
    return this.apiService.delete<{ success: boolean; message: string }>(`/carsuser/${id}`);
  }

  // Admin: Get pending cars
  getAdminPendingCars(params?: { page?: number; limit?: number }): Observable<Caruser[]> {
    return this.apiService.get<Caruser[]>('/carsuser/admin/pending', params);
  }

  // Admin: Approve car
  approveCar(id: string): Observable<{ message: string }> {
    return this.apiService.patch<{ message: string }>(`/carsuser/approve/${id}`, {});
  }
}
