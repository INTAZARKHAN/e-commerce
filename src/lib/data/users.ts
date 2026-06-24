import { User, Order, Message, Conversation, Notification } from '@/lib/types';
import { products } from './products';

export const users: User[] = [
  {
    id: 'admin-1',
    email: 'admin@store.com',
    name: 'Admin User',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100',
    role: 'admin',
    phone: '+1 (555) 123-4567',
    address: {
      street: '123 Admin Street',
      city: 'San Francisco',
      state: 'CA',
      zipCode: '94102',
      country: 'United States',
    },
    createdAt: '2023-01-01T00:00:00Z',
    updatedAt: '2024-03-20T10:00:00Z',
  },
  {
    id: 'user-1',
    email: 'john@example.com',
    name: 'John Smith',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100',
    role: 'user',
    phone: '+1 (555) 234-5678',
    address: {
      street: '456 Oak Avenue',
      city: 'Los Angeles',
      state: 'CA',
      zipCode: '90001',
      country: 'United States',
    },
    createdAt: '2024-01-15T10:00:00Z',
    updatedAt: '2024-03-18T14:30:00Z',
  },
  {
    id: 'user-2',
    email: 'sarah@example.com',
    name: 'Sarah Johnson',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100',
    role: 'user',
    phone: '+1 (555) 345-6789',
    address: {
      street: '789 Pine Street',
      city: 'New York',
      state: 'NY',
      zipCode: '10001',
      country: 'United States',
    },
    createdAt: '2024-02-01T08:00:00Z',
    updatedAt: '2024-03-19T09:15:00Z',
  },
  {
    id: 'user-3',
    email: 'mike@example.com',
    name: 'Mike Chen',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100',
    role: 'user',
    phone: '+1 (555) 456-7890',
    address: {
      street: '321 Elm Road',
      city: 'Chicago',
      state: 'IL',
      zipCode: '60601',
      country: 'United States',
    },
    createdAt: '2024-02-15T12:00:00Z',
    updatedAt: '2024-03-20T16:45:00Z',
  },
  {
    id: 'user-4',
    email: 'emily@example.com',
    name: 'Emily Davis',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100',
    role: 'user',
    createdAt: '2024-03-01T14:00:00Z',
    updatedAt: '2024-03-21T11:30:00Z',
  },
  {
    id: 'user-5',
    email: 'david@example.com',
    name: 'David Wilson',
    role: 'user',
    createdAt: '2024-03-10T09:00:00Z',
    updatedAt: '2024-03-22T08:00:00Z',
  },
];

export const orders: Order[] = [
  {
    id: 'ORD-001',
    userId: 'user-1',
    items: [
      { product: products[0], quantity: 1, price: 199.99 },
      { product: products[8], quantity: 2, price: 79.99 },
    ],
    status: 'delivered',
    shippingAddress: {
      street: '456 Oak Avenue',
      city: 'Los Angeles',
      state: 'CA',
      zipCode: '90001',
      country: 'United States',
    },
    billingAddress: {
      street: '456 Oak Avenue',
      city: 'Los Angeles',
      state: 'CA',
      zipCode: '90001',
      country: 'United States',
    },
    paymentMethod: 'Credit Card',
    subtotal: 359.97,
    tax: 32.40,
    shipping: 0,
    total: 392.37,
    trackingNumber: '1Z999AA10123456784',
    createdAt: '2024-03-01T10:00:00Z',
    updatedAt: '2024-03-10T14:00:00Z',
  },
  {
    id: 'ORD-002',
    userId: 'user-2',
    items: [
      { product: products[1], quantity: 1, price: 349.99 },
    ],
    status: 'shipped',
    shippingAddress: {
      street: '789 Pine Street',
      city: 'New York',
      state: 'NY',
      zipCode: '10001',
      country: 'United States',
    },
    billingAddress: {
      street: '789 Pine Street',
      city: 'New York',
      state: 'NY',
      zipCode: '10001',
      country: 'United States',
    },
    paymentMethod: 'PayPal',
    subtotal: 349.99,
    tax: 31.50,
    shipping: 9.99,
    total: 391.48,
    trackingNumber: '1Z999AA10123456785',
    createdAt: '2024-03-15T14:30:00Z',
    updatedAt: '2024-03-18T09:00:00Z',
  },
  {
    id: 'ORD-003',
    userId: 'user-3',
    items: [
      { product: products[2], quantity: 1, price: 299.99 },
      { product: products[4], quantity: 1, price: 159.99 },
    ],
    status: 'processing',
    shippingAddress: {
      street: '321 Elm Road',
      city: 'Chicago',
      state: 'IL',
      zipCode: '60601',
      country: 'United States',
    },
    billingAddress: {
      street: '321 Elm Road',
      city: 'Chicago',
      state: 'IL',
      zipCode: '60601',
      country: 'United States',
    },
    paymentMethod: 'Credit Card',
    subtotal: 459.98,
    tax: 41.40,
    shipping: 0,
    total: 501.38,
    createdAt: '2024-03-20T11:00:00Z',
    updatedAt: '2024-03-20T11:00:00Z',
  },
  {
    id: 'ORD-004',
    userId: 'user-1',
    items: [
      { product: products[5], quantity: 1, price: 2499.99 },
    ],
    status: 'pending',
    shippingAddress: {
      street: '456 Oak Avenue',
      city: 'Los Angeles',
      state: 'CA',
      zipCode: '90001',
      country: 'United States',
    },
    billingAddress: {
      street: '456 Oak Avenue',
      city: 'Los Angeles',
      state: 'CA',
      zipCode: '90001',
      country: 'United States',
    },
    paymentMethod: 'Credit Card',
    subtotal: 2499.99,
    tax: 225.00,
    shipping: 0,
    total: 2724.99,
    createdAt: '2024-03-22T09:00:00Z',
    updatedAt: '2024-03-22T09:00:00Z',
  },
  {
    id: 'ORD-005',
    userId: 'user-4',
    items: [
      { product: products[6], quantity: 2, price: 89.99 },
      { product: products[9], quantity: 1, price: 59.99 },
    ],
    status: 'delivered',
    shippingAddress: {
      street: '555 Maple Lane',
      city: 'Seattle',
      state: 'WA',
      zipCode: '98101',
      country: 'United States',
    },
    billingAddress: {
      street: '555 Maple Lane',
      city: 'Seattle',
      state: 'WA',
      zipCode: '98101',
      country: 'United States',
    },
    paymentMethod: 'Credit Card',
    subtotal: 239.97,
    tax: 24.00,
    shipping: 5.99,
    total: 269.96,
    trackingNumber: '1Z999AA10123456786',
    createdAt: '2024-03-05T16:00:00Z',
    updatedAt: '2024-03-12T10:00:00Z',
  },
];

export const conversations: Conversation[] = [
  {
    id: 'conv-1',
    participants: [
      { userId: 'user-1', userName: 'John Smith', userAvatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100' },
      { userId: 'admin-1', userName: 'Support Team', userAvatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100' },
    ],
    lastMessage: {
      id: 'msg-3',
      conversationId: 'conv-1',
      senderId: 'admin-1',
      senderName: 'Support Team',
      senderRole: 'admin',
      content: 'Your order has been shipped! You can track it using the tracking number in your order details.',
      read: false,
      createdAt: '2024-03-22T10:30:00Z',
    },
    unreadCount: 1,
    createdAt: '2024-03-20T09:00:00Z',
    updatedAt: '2024-03-22T10:30:00Z',
  },
  {
    id: 'conv-2',
    participants: [
      { userId: 'user-2', userName: 'Sarah Johnson', userAvatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100' },
      { userId: 'admin-1', userName: 'Support Team', userAvatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100' },
    ],
    lastMessage: {
      id: 'msg-5',
      conversationId: 'conv-2',
      senderId: 'user-2',
      senderName: 'Sarah Johnson',
      senderRole: 'user',
      content: 'Thank you for the quick response! I will wait for the refund.',
      read: true,
      createdAt: '2024-03-21T15:45:00Z',
    },
    unreadCount: 0,
    createdAt: '2024-03-19T14:00:00Z',
    updatedAt: '2024-03-21T15:45:00Z',
  },
];

export const messages: Message[] = [
  {
    id: 'msg-1',
    conversationId: 'conv-1',
    senderId: 'user-1',
    senderName: 'John Smith',
    senderAvatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100',
    senderRole: 'user',
    content: 'Hi, I have a question about my recent order. When will it be shipped?',
    read: true,
    createdAt: '2024-03-20T09:00:00Z',
  },
  {
    id: 'msg-2',
    conversationId: 'conv-1',
    senderId: 'admin-1',
    senderName: 'Support Team',
    senderAvatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100',
    senderRole: 'admin',
    content: 'Hello John! Thank you for reaching out. Let me check on your order status.',
    read: true,
    createdAt: '2024-03-20T09:15:00Z',
  },
  {
    id: 'msg-3',
    conversationId: 'conv-1',
    senderId: 'admin-1',
    senderName: 'Support Team',
    senderAvatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100',
    senderRole: 'admin',
    content: 'Your order has been shipped! You can track it using the tracking number in your order details.',
    read: false,
    createdAt: '2024-03-22T10:30:00Z',
  },
  {
    id: 'msg-4',
    conversationId: 'conv-2',
    senderId: 'user-2',
    senderName: 'Sarah Johnson',
    senderAvatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100',
    senderRole: 'user',
    content: 'I would like to return an item from my order. How do I proceed?',
    read: true,
    createdAt: '2024-03-19T14:00:00Z',
  },
  {
    id: 'msg-5',
    conversationId: 'conv-2',
    senderId: 'user-2',
    senderName: 'Sarah Johnson',
    senderAvatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100',
    senderRole: 'user',
    content: 'Thank you for the quick response! I will wait for the refund.',
    read: true,
    createdAt: '2024-03-21T15:45:00Z',
  },
];

export const notifications: Notification[] = [
  {
    id: 'notif-1',
    type: 'order',
    title: 'Order Shipped',
    description: 'Your order #ORD-002 has been shipped and is on its way!',
    read: false,
    createdAt: '2024-03-22T10:00:00Z',
  },
  {
    id: 'notif-2',
    type: 'message',
    title: 'New Message',
    description: 'You have a new message from Support Team.',
    read: false,
    createdAt: '2024-03-22T10:30:00Z',
  },
  {
    id: 'notif-3',
    type: 'system',
    title: 'Welcome to Our Store!',
    description: 'Thank you for joining us. Enjoy 10% off your first order!',
    read: true,
    createdAt: '2024-03-15T08:00:00Z',
  },
];

export function getUserById(id: string): User | undefined {
  return users.find(u => u.id === id);
}

export function getUserOrders(userId: string): Order[] {
  return orders.filter(o => o.userId === userId);
}

export function getOrderById(orderId: string): Order | undefined {
  return orders.find(o => o.id === orderId);
}

export function getUserConversations(userId: string): Conversation[] {
  return conversations.filter(c =>
    c.participants.some(p => p.userId === userId)
  );
}

export function getConversationMessages(conversationId: string): Message[] {
  return messages.filter(m => m.conversationId === conversationId);
}

export function getUserNotifications(userId: string): Notification[] {
  return notifications;
}