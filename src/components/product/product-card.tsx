'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Heart, ShoppingCart, Star, Eye } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { Product } from '@/lib/types';
import { useCart } from '@/lib/context/cart-context';
import { useUI } from '@/lib/context/ui-context';
import { formatPrice, cn } from '@/lib/utils';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { addItem } = useCart();
  const { addToWishlist, removeFromWishlist, isInWishlist } = useUI();

  const inWishlist = isInWishlist(product.id);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    addItem({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.images?.[0] || '/placeholder.png',
    });
  };

  const handleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    if (inWishlist) {
      removeFromWishlist(product.id);
    } else {
      addToWishlist(product);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <Card className="group overflow-hidden transition-all hover:shadow-lg cursor-pointer">

        {/* CLICKABLE AREA */}
        <Link href={`/product/${product.id}`} className="block">
          <div className="relative aspect-square overflow-hidden">
            <img
              src={product.images?.[0] || '/placeholder.png'}
              alt={product.name}
              className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-110"
            />

            {/* BADGES */}
            <div className="absolute left-2 top-2 flex flex-col gap-1">
              {product.isNew && <Badge className="bg-green-500">New</Badge>}
              {product.discount && (
                <Badge className="bg-red-500">-{product.discount}%</Badge>
              )}
            </div>

            {/* ACTION BUTTONS */}
            <div className="absolute right-2 top-2 flex flex-col gap-2 opacity-0 transition-opacity group-hover:opacity-100">

              <Button
                size="icon"
                variant="secondary"
                className="h-8 w-8"
                onClick={handleWishlist}
              >
                <Heart
                  className={cn(
                    'h-4 w-4',
                    inWishlist && 'fill-red-500 text-red-500'
                  )}
                />
              </Button>

              <Button
                size="icon"
                variant="secondary"
                className="h-8 w-8"
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  window.location.href = `/product/${product.id}`;
                }}
              >
                <Eye className="h-4 w-4" />
              </Button>
            </div>

            {/* ADD TO CART */}
            <div className="absolute bottom-0 left-0 right-0 translate-y-full bg-gradient-to-t from-black/60 to-transparent p-4 transition-transform group-hover:translate-y-0">
              <Button className="w-full" size="sm" onClick={handleAddToCart}>
                <ShoppingCart className="mr-2 h-4 w-4" />
                Add to Cart
              </Button>
            </div>
          </div>
        </Link>

        {/* CONTENT */}
        <CardContent className="p-4">
          <p className="text-xs text-muted-foreground">{product.category}</p>

          <h3 className="mt-1 line-clamp-2 font-semibold">
            {product.name}
          </h3>

          <div className="mt-2 flex items-center gap-1">
            <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
            <span className="text-sm font-medium">{product.rating}</span>
            <span className="text-xs text-muted-foreground">
              ({product.reviewCount})
            </span>
          </div>

          <div className="mt-2 flex items-center gap-2">
            <span className="text-lg font-bold">
              {formatPrice(product.price)}
            </span>

            {product.originalPrice && (
              <span className="text-sm text-muted-foreground line-through">
                {formatPrice(product.originalPrice)}
              </span>
            )}
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}