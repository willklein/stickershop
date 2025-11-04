export interface Sticker {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: string;
}

export interface CartItem {
  sticker: Sticker;
  quantity: number;
}

export interface CartContextType {
  items: CartItem[];
  addToCart: (sticker: Sticker) => void;
  removeFromCart: (stickerId: string) => void;
  updateQuantity: (stickerId: string, quantity: number) => void;
  clearCart: () => void;
  getTotalItems: () => number;
  getTotalPrice: () => number;
}

export interface Order {
  id: string;
  items: CartItem[];
  total: number;
  createdAt: string;
}
