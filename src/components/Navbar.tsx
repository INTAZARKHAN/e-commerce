"use client";

import Link from "next/link";
import { ShoppingCart, User } from "lucide-react";

export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur border-b">
      <div className="max-w-7xl mx-auto flex items-center justify-between p-4">
        
        {/* Logo */}
        <Link href="/" className="text-xl font-bold">
          ShopX
        </Link>

        {/* Links */}
        <div className="hidden md:flex gap-6 text-sm">
          <Link href="/products">Products</Link>
          <Link href="/categories">Categories</Link>
          <Link href="/dashboard">Dashboard</Link>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-4">
          <Link href="/cart">
            <ShoppingCart className="w-5 h-5" />
          </Link>

          <Link href="/account">
            <User className="w-5 h-5" />
          </Link>
        </div>
      </div>
    </nav>
  );
}