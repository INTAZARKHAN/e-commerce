import { ProductsTable } from '@/components/admin/products-table';

export default function AdminProductsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Products</h1>
        <p className="mt-2 text-muted-foreground">
          Manage your product inventory
        </p>
      </div>
      <ProductsTable />
    </div>
  );
}