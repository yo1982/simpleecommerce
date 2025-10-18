export type Page = 'home' | 'products' | 'offers' | 'about' | 'cart';

export interface Product {
  id: number;
  name: string;
  category: string;
  description: string;
  price: number;
  salePrice?: number;
  imageUrl: string;
}

export interface CartItem extends Product {
  quantity: number;
}
