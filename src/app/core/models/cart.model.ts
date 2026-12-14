export interface CartItem {
  id: string;
  modelType: 'Car' | 'Caruser';
  orderType: 'Sale' | 'Rent';
  name: string;
  price: number;
  originalPrice?: number;
  image: string;
  year?: number;
  transmission?: string;
  fuelType?: string;
  ownerName?: string;
  quantity: number;
  addedAt: string;
}
