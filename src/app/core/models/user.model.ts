export interface User {
  _id: string;
  fullName: string;
  email: string;
  role: 'user' | 'admin';
  isBlocked?: boolean;
  createdAt?: string;
  updatedAt?: string;
}

export interface AuthResponse {
  message?: string;
  user: User;
  token: string;
  refreshToken?: string;
}
