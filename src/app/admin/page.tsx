'use client';

import React from 'react';
import { DollarSign, ShoppingCart, Users, Package } from 'lucide-react';
import { StatCard } from '@/components/admin/stat-card';
import { RevenueChart, OrdersChart, TopProductsChart } from '@/components/admin/analytics-charts';  
import { analyticsData } from '@/lib/data/analytics';
import { orders } from '@/lib/data/users';
import { formatPrice } from '@/lib/utils';

export default function AdminDashboard() {
  const recentOrders = orders.slice(0, 5);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Dashboard</h1>
        <p className="mt-2 text-muted-foreground">
          Welcome back! Here is what is happening with your store.
        </p>
      </div>

      {/* Stats */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          title="Total Revenue"
          value={formatPrice(analyticsData.revenue.total)}
          change={analyticsData.revenue.change}
          icon={DollarSign}
          trend="up"
        />
        <StatCard
          title="Total Orders"
          value={analyticsData.orders.total.toLocaleString()}
          change={analyticsData.orders.change}
          icon={ShoppingCart}
          trend="up"
        />
        <StatCard
          title="Total Users"
          value={analyticsData.users.total.toLocaleString()}
          change={analyticsData.users.change}
          icon={Users}
          trend="up"
        />
        <StatCard
          title="Total Products"
          value={analyticsData.products.total.toLocaleString()}
          icon={Package}
        />
      </div>

      {/* Charts */}
      <div className="grid gap-6 lg:grid-cols-2">
        <RevenueChart />
        <OrdersChart />
      </div>

      <TopProductsChart />
    </div>
  );
}