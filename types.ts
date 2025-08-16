
export interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  imageUrl: string;
  category: string;
  priceId: string;
}

export interface User {
  id: string;
  email: string;
}

export interface CartItem extends Product {
  quantity: number;
}

export type Page = 'home' | 'cart' | 'auth' | 'success';