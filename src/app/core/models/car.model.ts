export interface Car {
  _id?: string;
  images: string[];
  name: string;
  description?: string;
  price: number;
  originalPrice?: number;
  discount?: number;
  discountPercentage?: number;
  stock?: number;
  type?: 'Sale' | 'Rent' | string;
  operationType?: string;
  status?: string;
  addedDate?: string | Date;
  factoryCondition?: string;
  doors?: number;
  modification?: string;
  horsepower?: number;
  engineCapacity?: number;
  fuelType?: string;
  transmission?: string;
  year?: number;
  kilometers?: number;
  color?: string;
  features?: string[];
  createdAt?: string;
  updatedAt?: string;
}

export interface CarsApiResponse {
  success: boolean;
  cars?: Car[];
  car?: Car;
  message?: string;
}
