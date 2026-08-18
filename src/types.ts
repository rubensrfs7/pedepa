export interface Product {
  id: string;
  storeId: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: string;
  popular?: boolean;
}

export interface Store {
  id: string;
  name: string;
  category: string;
  categorySlug: string;
  logo: string;
  banner: string;
  rating: number;
  ratingCount: number;
  deliveryTime: string;
  deliveryFee: number;
  isOpen: boolean;
  distance: string;
  featured?: boolean;
}

export interface CartItem {
  product: Product;
  quantity: number;
  observation?: string;
  storeId: string;
  storeName: string;
}

export type OrderStatus = 'recebido' | 'preparacao' | 'caminho' | 'entregue';

export interface Order {
  id: string;
  protocol: string;
  storeId: string;
  storeName: string;
  storeLogo: string;
  items: CartItem[];
  subtotal: number;
  deliveryFee: number;
  total: number;
  address: {
    street: string;
    number: string;
    complement?: string;
    neighborhood: string;
    city: string;
    reference?: string;
  };
  paymentMethod: {
    type: 'pix' | 'card' | 'cash';
    details: string;
    changeFor?: number;
  };
  status: OrderStatus;
  createdAt: string;
  estimatedDeliveryTime: string;
}

export interface Address {
  id: string;
  title: string;
  street: string;
  number: string;
  complement?: string;
  neighborhood: string;
  city: string;
  reference?: string;
  isDefault?: boolean;
}

export interface UserProfile {
  name: string;
  email: string;
  phone: string;
  avatar: string;
  addresses: Address[];
  paymentMethods: {
    id: string;
    type: 'pix' | 'card' | 'cash';
    name: string;
    last4?: string;
    isDefault?: boolean;
  }[];
}
