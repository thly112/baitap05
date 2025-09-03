export interface IUser {
  id: number;
  email: string;
  name: string;
  role?: 'user' | 'admin';
  createdAt?: string;
  updatedAt?: string;
}
export interface Product {
  id: number;
  name: string;
  category: string;
  price: number;
  stock: number;
  createdAt: string;
  updatedAt: string;
}

