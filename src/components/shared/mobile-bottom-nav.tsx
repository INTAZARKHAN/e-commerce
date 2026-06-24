'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, Search, ShoppingCart, Heart, User } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { useAuth } from '@/lib/context/auth-context';
import { useCart } from '@/lib/context/cart-context';
import { useUI } from '@/lib/context/ui-context';
import { cn } from '@/lib/utils';

const navItems = [
  { name: 'Home', href: '/', icon: Home },
  { name: 'Search', href: '#', icon: Search, action: 'search' },
  { name: 'Cart', href: '#', icon: ShoppingCart, action: 'cart' },
  { name: 'Wishlist', href: '/dashboard/wishlist', icon: Heart },
  { name: 'Account', href: '/dashboard', icon: User },
];

export function MobileBottomNav() {
  const pathname = usePathname();
  const { user } = useAuth();
  const { items } = useCart();
  const { wishlist, openCart, openSearch } = useUI();

  const handleAction = (action?: string) => {
    if (action === 'cart') openCart();
    if (action === 'search') openSearch();
  };

  // total item count (correct way)
  const itemCount = items.reduce((total, item) => total + item.quantity, 0);

  if (pathname.startsWith('/login') || pathname.startsWith('/signup')) {
    return null;
  }

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 border-t bg-background md:hidden">
      <div className="flex items-center justify-around py-2">
        {navItems.map(item => {
          const isActive = pathname === item.href;
          const isAction = !!item.action;

          const content = (
            <>
              <div className="relative">
                <item.icon
                  className={cn(
                    'h-5 w-5',
                    isActive ? 'text-primary' : 'text-muted-foreground'
                  )}
                />

                {item.name === 'Cart' && itemCount > 0 && (
                  <Badge className="absolute -right-2 -top-2 h-4 w-4 p-0 text-[10px]">
                    {itemCount}
                  </Badge>
                )}

                {item.name === 'Wishlist' && wishlist.length > 0 && (
                  <Badge className="absolute -right-2 -top-2 h-4 w-4 p-0 text-[10px]">
                    {wishlist.length}
                  </Badge>
                )}
              </div>

              <span
                className={cn(
                  'text-[10px]',
                  isActive ? 'text-primary' : 'text-muted-foreground'
                )}
              >
                {item.name}
              </span>
            </>
          );

          if (isAction) {
            return (
              <button
                key={item.name}
                onClick={() => handleAction(item.action)}
                className="flex flex-col items-center gap-1 p-2"
              >
                {content}
              </button>
            );
          }

          const href =
            item.name === 'Account' && !user ? '/login' : item.href;

          return (
            <Link
              key={item.name}
              href={href}
              className="flex flex-col items-center gap-1 p-2"
            >
              {content}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}