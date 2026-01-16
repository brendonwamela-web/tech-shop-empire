export interface Product {
  id: string;
  name: string;
  category: 'laptops' | 'smartphones' | 'accessories' | 'pc-components';
  description: string;
  price: number;
  originalPrice?: number;
  stock: number;
  images: string[];
  specifications: Record<string, string>;
  rating: number;
  reviews: number;
  featured?: boolean;
  onSale?: boolean;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface User {
  id: string;
  name: string;
  email: string;
  address?: {
    street: string;
    city: string;
    state: string;
    zipCode: string;
    country: string;
  };
}

export interface Order {
  id: string;
  userId: string;
  items: Array<{
    product: Product;
    quantity: number;
    price: number;
  }>;
  totalPrice: number;
  status: 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled';
  createdAt: string;
  shippingAddress: {
    street: string;
    city: string;
    state: string;
    zipCode: string;
    country: string;
  };
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  icon: string;
  description: string;
}