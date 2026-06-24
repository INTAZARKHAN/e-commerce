'use client';

import React from 'react';
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from 'recharts';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { analyticsData } from '@/lib/data/analytics';
import { formatPrice } from '@/lib/utils';

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884d8'];


// ✅ SAFE FORMATTER (IMPORTANT FIX)
const safeNumber = (value: any) => {
  if (value === undefined || value === null) return 0;
  return Number(value);
};

export function RevenueChart() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Revenue Overview</CardTitle>
      </CardHeader>

      <CardContent>
        <div className="h-[300px]">
          <ResponsiveContainer width="100%" height="100%">

            <LineChart data={analyticsData.revenue.data}>
              <CartesianGrid strokeDasharray="3 3" />

              <XAxis
                dataKey="date"
                tickFormatter={(value) =>
                  new Date(value).toLocaleDateString('en-US', {
                    month: 'short',
                    day: 'numeric',
                  })
                }
              />

              <YAxis
                tickFormatter={(value) => `$${safeNumber(value) / 1000}k`}
              />

              <Tooltip
                formatter={(value: any) => [
                  formatPrice(safeNumber(value)),
                  'Revenue',
                ]}
              />

              <Line
                type="monotone"
                dataKey="value"
                stroke="#8884d8"
                strokeWidth={2}
                dot={false}
              />
            </LineChart>

          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
}


// ---------------- ORDERS ----------------

export function OrdersChart() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Orders Overview</CardTitle>
      </CardHeader>

      <CardContent>
        <div className="h-[300px]">
          <ResponsiveContainer width="100%" height="100%">

            <BarChart data={analyticsData.orders.data}>
              <CartesianGrid strokeDasharray="3 3" />

              <XAxis
                dataKey="date"
                tickFormatter={(value) =>
                  new Date(value).toLocaleDateString('en-US', {
                    month: 'short',
                    day: 'numeric',
                  })
                }
              />

              <YAxis />

              <Tooltip
                formatter={(value: any) => [safeNumber(value), 'Orders']}
              />

              <Bar
                dataKey="value"
                fill="#8884d8"
                radius={[4, 4, 0, 0]}
              />
            </BarChart>

          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
}


// ---------------- TOP PRODUCTS ----------------

export function TopProductsChart() {
  const data = analyticsData.products.topSelling.map((item) => ({
    name:
      item.product.name.length > 20
        ? item.product.name.slice(0, 20) + '...'
        : item.product.name,
    sales: item.sales,
  }));

  return (
    <Card>
      <CardHeader>
        <CardTitle>Top Selling Products</CardTitle>
      </CardHeader>

      <CardContent>
        <div className="h-[300px]">
          <ResponsiveContainer width="100%" height="100%">

            <BarChart data={data} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" />

              <XAxis type="number" />
              <YAxis type="category" dataKey="name" width={150} />

              <Tooltip
                formatter={(value: any) => [safeNumber(value), 'Sales']}
              />

              <Bar
                dataKey="sales"
                fill="#00C49F"
                radius={[0, 4, 4, 0]}
              />
            </BarChart>

          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
}


// ---------------- CATEGORY PIE ----------------

export function CategoryDistributionChart() {
  const data = [
    { name: 'Electronics', value: 35 },
    { name: 'Clothing', value: 25 },
    { name: 'Home & Garden', value: 20 },
    { name: 'Sports', value: 12 },
    { name: 'Other', value: 8 },
  ];

  return (
    <Card>
      <CardHeader>
        <CardTitle>Sales by Category</CardTitle>
      </CardHeader>

      <CardContent>
        <div className="h-[300px]">
          <ResponsiveContainer width="100%" height="100%">

            <PieChart>
              <Pie
                data={data}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={100}
                paddingAngle={5}
                dataKey="value"

                // ✅ SAFE percent fix
                label={({ name, percent }: any) =>
                  `${name} ${((percent ?? 0) * 100).toFixed(0)}%`
                }
              >
                {data.map((entry, index) => (
                  <Cell
                    key={`cell-${index}`}
                    fill={COLORS[index % COLORS.length]}
                  />
                ))}
              </Pie>

              <Tooltip
                formatter={(value: any) => [
                  `${safeNumber(value)}%`,
                  'Share',
                ]}
              />

            </PieChart>

          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
}