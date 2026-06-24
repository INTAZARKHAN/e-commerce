import { OrdersTable } from '@/components/admin/order-table';

export default function AdminOrdersPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Orders</h1>
        <p className="mt-2 text-muted-foreground">
          Manage and track customer orders
        </p>
      </div>
      <OrdersTable />
    </div>
  );
}