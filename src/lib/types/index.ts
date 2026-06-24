// Product Types
export interface Product {
  id: string;
  name: string;
  description: string;

  price: number;
  originalPrice?: number;

  images: string[];

  category: string;
  subcategory?: string;

  rating: number;
  reviewCount: number;

  stock: number;

  sku: string;

  tags: string[];
  features: string[];
  specifications: Record<string, string>;

  isNew?: boolean;
  isFeatured?: boolean;
  discount?: number;

  createdAt: string;
  updatedAt: string;
}
export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string;
  image: string;
  productCount: number;
}

// Cart Types
export interface CartItem {
  product: Product;
  quantity: number;
}

export interface Cart {
  items: CartItem[];
  subtotal: number;
  tax: number;
  shipping: number;
  total: number;
}

// User Types
export interface User {
  id: string;
  email: string;
  name: string;
  avatar?: string;
  role: 'user' | 'admin';
  phone?: string;
  address?: Address;
  createdAt: string;
  updatedAt: string;
}

export interface Address {
  street: string;
  city: string;
  state: string;
  zipCode: string;
  country: string;
}

// Order Types
export interface Order {
  id: string;
  userId: string;
  items: OrderItem[];
  status: OrderStatus;
  shippingAddress: Address;
  billingAddress: Address;
  paymentMethod: string;
  subtotal: number;
  tax: number;
  shipping: number;
  total: number;
  trackingNumber?: string;
  createdAt: string;
  updatedAt: string;
}

export interface OrderItem {
  product: Product;
  quantity: number;
  price: number;
}

export type OrderStatus = 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled';

// Message Types
export interface Message {
  id: string;
  conversationId: string;
  senderId: string;
  senderName: string;
  senderAvatar?: string;
  senderRole: 'user' | 'admin';
  content: string;
  read: boolean;
  createdAt: string;
}

export interface Conversation {
  id: string;
  participants: {
    userId: string;
    userName: string;
    userAvatar?: string;
  }[];
  lastMessage?: Message;
  unreadCount: number;
  createdAt: string;
  updatedAt: string;
}

// Review Types
export interface Review {
  id: string;
  productId: string;
  userId: string;
  userName: string;
  userAvatar?: string;
  rating: number;
  title: string;
  content: string;
  helpful: number;
  verified: boolean;
  createdAt: string;
}

// Analytics Types
export interface AnalyticsData {
  revenue: {
    total: number;
    change: number;
    data: { date: string; value: number }[];
  };
  orders: {
    total: number;
    change: number;
    data: { date: string; value: number }[];
  };
  users: {
    total: number;
    change: number;
    data: { date: string; value: number }[];
  };
  products: {
    total: number;
    topSelling: { product: Product; sales: number }[];
  };
}

// Filter Types
export interface ProductFilters {
  category?: string;
  minPrice?: number;
  maxPrice?: number;
  rating?: number;
  inStock?: boolean;
  search?: string;
  sortBy?: 'price-asc' | 'price-desc' | 'rating' | 'newest' | 'popular';
}

// Notification Types
export interface Notification {
  id: string;
  type: 'order' | 'message' | 'system';
  title: string;
  description: string;
  read: boolean;
  createdAt: string;
}
