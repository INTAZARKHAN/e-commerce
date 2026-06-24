'use client';

import React from 'react';
import { Heart } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ProductGrid } from '@/components/product/product-grid';
import { useUI } from '@/lib/context/ui-context';
import Link from 'next/link';

export default function WishlistPage() {
  const { wishlist } = useUI();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">My Wishlist</h1>
        <p className="mt-2 text-muted-foreground">
          {wishlist.length} {wishlist.length === 1 ? 'item' : 'items'} saved
        </p>
      </div>

      {wishlist.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-16 text-center">
          <Heart className="h-16 w-16 text-muted-foreground" />
          <h3 className="mt-4 text-lg font-semibold">Your wishlist is empty</h3>
          <p className="mt-2 text-muted-foreground">
            Save items you love by clicking the heart icon
          </p>
          <Button asChild className="mt-4">
            <Link href="/products">Browse Products</Link>
          </Button>
        </div>
      ) : (
        <ProductGrid products={wishlist} columns={3} />
      )}
    </div>
  );
}