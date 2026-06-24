import Link from "next/link";

export default function AdminSidebar() {
  return (
    <aside className="w-64 h-screen border-r p-4 space-y-4">
      <h2 className="font-bold text-lg">Admin</h2>

      <nav className="flex flex-col gap-2 text-sm">
        <Link href="/admin">Dashboard</Link>
        <Link href="/admin/products">Products</Link>
        <Link href="/admin/orders">Orders</Link>
        <Link href="/admin/users">Users</Link>
        <Link href="/admin/analytics">Analytics</Link>
      </nav>
    </aside>
  );
}