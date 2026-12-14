import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiService } from './api.service';
import { Car, CarsApiResponse } from '../models/car.model';

@Injectable({
  providedIn: 'root'
})
export class CarService {
  constructor(private apiService: ApiService) {}

  getAllCars(params?: { page?: number; limit?: number; q?: string; type?: string; sort?: string; direction?: string }): Observable<CarsApiResponse> {
    return this.apiService.get<CarsApiResponse>('/cars', params);
  }

  getCarById(id: string): Observable<CarsApiResponse> {
    return this.apiService.get<CarsApiResponse>(`/cars/${id}`);
  }

  createCar(formData: FormData): Observable<CarsApiResponse> {
    return this.apiService.post<CarsApiResponse>('/cars', formData);
  }

  updateCar(id: string, formData: FormData): Observable<CarsApiResponse> {
    return this.apiService.put<CarsApiResponse>(`/cars/${id}`, formData);
  }

  deleteCar(id: string): Observable<CarsApiResponse> {
    return this.apiService.delete<CarsApiResponse>(`/cars/${id}`);
  }
}
