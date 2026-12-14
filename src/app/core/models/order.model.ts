import { Car } from './car.model';
import { Caruser } from './caruser.model';
import { User } from './user.model';

export interface OrderStatusHistory {
  status: string;
  at: string | Date;
  note?: string;
}

export interface CustomerDetails {
  fullName: string;
  email: string;
  phone: string;
  address: string;
  city?: string;
}

export interface PaymentDetails {
  method: string;
  notes?: string;
}

export interface Order {
  _id?: string;
  user?: string | User;
  productId: string | Car | Caruser;
  productModel: 'Car' | 'Caruser';
  orderType: 'Sale' | 'Rent';
  price: number;
  rentStart?: string | Date;
  rentEnd?: string | Date;
  status: 'pending' | 'approved' | 'rejected' | 'completed' | 'cancelled';
  payment: PaymentDetails;
  statusHistory?: OrderStatusHistory[];
  customerDetails: CustomerDetails;
  createdAt?: string;
  updatedAt?: string;
}
