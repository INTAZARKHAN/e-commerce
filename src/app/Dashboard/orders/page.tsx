'use client';

import React from 'react';
import { OrderList } from '@/components/dashboard/order-list';
import { useAuth } from '@/lib/context/auth-context';
import { getUserOrders } from '@/lib/data/users';

export default function OrdersPage() {
  const { user } = useAuth();

  if (!user) {
    return null;
  }

  const orders = getUserOrders(user.id);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">My Orders</h1>
        <p className="mt-2 text-muted-foreground">
          Track and manage your orders
        </p>
      </div>
      <OrderList orders={orders} />
    </div>
  );
}