'use client';

import React from 'react';
import Link from 'next/link';

// ✅ DEFAULT EXPORT
export default function Navbar() {
  return (
    <header className="w-full border-b bg-white dark:bg-black">
      <div className="container flex h-16 items-center justify-between">

        {/* LOGO */}
        <Link href="/" className="text-xl font-bold">
          Store
        </Link>

        {/* NAV LINKS */}
        <nav className="flex items-center gap-6">
          <Link href="/">Home</Link>
          <Link href="/products">Products</Link>
          <Link href="/cart">Cart</Link>
        </nav>

      </div>
    </header>
  );
}