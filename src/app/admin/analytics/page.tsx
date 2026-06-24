'use client';

import React from 'react';
import { DollarSign, ShoppingCart, Users, TrendingUp } from 'lucide-react';
import { StatCard } from '@/components/admin/stat-card';
import {
  RevenueChart,
  OrdersChart,
  TopProductsChart,
  CategoryDistributionChart,
} from "@/components/admin/analytics-charts";   
import { analyticsData } from '@/lib/data/analytics';
import { formatPrice } from '@/lib/utils';

export default function AdminAnalyticsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Analytics</h1>
        <p className="mt-2 text-muted-foreground">
          Detailed insights into your store performance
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
          title="Conversion Rate"
          value="3.2%"
          change={0.5}
          icon={TrendingUp}
          trend="up"
        />
      </div>

      {/* Charts */}
      <div className="grid gap-6 lg:grid-cols-2">
        <RevenueChart />
        <OrdersChart />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <TopProductsChart />
        <CategoryDistributionChart />
      </div>
    </div>
  );
}