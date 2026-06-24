'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search,
  ShoppingCart,
  Heart,
  User,
  Menu,
  X,
  ChevronDown,
} from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

import { useCart } from '@/lib/context/cart-context';
import { useUI } from '@/lib/context/ui-context';
import { useAuth } from '@/lib/context/auth-context';
import { categories } from '@/lib/data/products';
import { cn } from '@/lib/utils';

// ✅ IMPORTANT: NAMED EXPORT
export function Navbar() {
  const pathname = usePathname();
  const { items } = useCart();
  const { wishlist, openCart, openSearch, toggleMobileMenu, isMobileMenuOpen } = useUI();
  const { user } = useAuth();

  const [showCategories, setShowCategories] = useState(false);

  const itemCount = items.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'Products', href: '/products' },
    { name: 'Categories', href: '/products', hasDropdown: true },
    { name: 'Deals', href: '/products?sale=true' },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/90 backdrop-blur">
      <div className="container flex h-16 items-center justify-between">

        {/* LOGO */}
        <Link href="/" className="flex items-center gap-2">
          <div className="h-8 w-8 bg-primary rounded-lg flex items-center justify-center">
            <span className="text-white font-bold">S</span>
          </div>
          <span className="font-bold text-lg hidden sm:block">Store</span>
        </Link>

        {/* DESKTOP NAV */}
        <nav className="hidden md:flex items-center gap-6">
          {navLinks.map((link) => (
            <div key={link.name} className="relative">

              {link.hasDropdown ? (
                <div
                  onMouseEnter={() => setShowCategories(true)}
                  onMouseLeave={() => setShowCategories(false)}
                >
                  <button className="flex items-center gap-1 text-sm font-medium hover:text-primary">
                    {link.name}
                    <ChevronDown className="h-4 w-4" />
                  </button>

                  <AnimatePresence>
                    {showCategories && (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 10 }}
                        className="absolute top-full mt-2 w-48 bg-white dark:bg-black border rounded-lg shadow-md p-2"
                      >
                        {categories.map((cat) => (
                          <Link
                            key={cat.id}
                            href={`/products?category=${cat.slug}`}
                            className="block px-3 py-2 text-sm hover:bg-gray-100 dark:hover:bg-zinc-800 rounded"
                          >
                            {cat.name}
                          </Link>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ) : (
                <Link
                  href={link.href}
                  className={cn(
                    'text-sm font-medium hover:text-primary',
                    pathname === link.href
                      ? 'text-primary'
                      : 'text-muted-foreground'
                  )}
                >
                  {link.name}
                </Link>
              )}
            </div>
          ))}
        </nav>

        {/* ACTIONS */}
        <div className="flex items-center gap-2">

          {/* SEARCH */}
          <Button variant="ghost" size="icon" onClick={openSearch}>
            <Search className="h-5 w-5" />
          </Button>

          {/* WISHLIST */}
          <Button variant="ghost" size="icon" className="relative">
            <Heart className="h-5 w-5" />
            {wishlist.length > 0 && (
              <Badge className="absolute -top-1 -right-1 text-xs h-5 w-5 flex items-center justify-center">
                {wishlist.length}
              </Badge>
            )}
          </Button>

          {/* CART */}
          <Button variant="ghost" size="icon" onClick={openCart} className="relative">
            <ShoppingCart className="h-5 w-5" />
            {itemCount > 0 && (
              <Badge className="absolute -top-1 -right-1 text-xs h-5 w-5 flex items-center justify-center">
                {itemCount}
              </Badge>
            )}
          </Button>

          {/* USER */}
          {user ? (
            <Button variant="ghost" size="icon">
              <User className="h-5 w-5" />
            </Button>
          ) : (
            <Link href="/login">
              <Button size="sm">Login</Button>
            </Link>
          )}

          {/* MOBILE MENU */}
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden"
            onClick={toggleMobileMenu}
          >
            {isMobileMenuOpen ? <X /> : <Menu />}
          </Button>
        </div>
      </div>

      {/* MOBILE NAV */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ height: 0 }}
            animate={{ height: 'auto' }}
            exit={{ height: 0 }}
            className="md:hidden border-t"
          >
            <div className="p-4 flex flex-col gap-2">
              {navLinks.map((link) => (
                <Link key={link.name} href={link.href} className="p-2 text-sm">
                  {link.name}
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

    </header>
  );
}