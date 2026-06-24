'use client';

import React from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus, Trash2, ShoppingBag, ArrowRight, Tag } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Separator } from '@/components/ui/separator';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useCart } from '@/lib/context/cart-context';
import { formatPrice } from '@/lib/utils';

export function CartPage() {
  const { 
    items, 
    removeItem, 
    updateQuantity, 
    getSubtotal, 
    getShipping, 
    getTax, 
    getTotal,
    clearCart // ⚠️ agar context mein nahi hai to niche fallback use hoga
  } = useCart();

  const [couponCode, setCouponCode] = React.useState('');

  // ✅ fallback (agar clearCart context mein nahi hai)
  const handleClearCart = () => {
    if (clearCart) {
      clearCart();
    } else {
      items.forEach(item => removeItem(item.product.id));
    }
  };

  if (items.length === 0) {
    return (
      <div className="container py-16">
        <div className="flex flex-col items-center justify-center gap-4 py-16">
          <ShoppingBag className="h-24 w-24 text-muted-foreground" />
          <h1 className="text-2xl font-bold">Your cart is empty</h1>
          <p className="text-center text-muted-foreground">
            Looks like you have not added anything to your cart yet.
          </p>
          <Button asChild size="lg">
            <Link href="/products">Start Shopping</Link>
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="container py-8">
      <div className="mb-8 flex items-center justify-between">
        <h1 className="text-3xl font-bold">Shopping Cart</h1>
        <Button variant="ghost" onClick={handleClearCart} className="text-destructive">
          Clear Cart
        </Button>
      </div>

      <div className="grid gap-8 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle>Cart Items ({items.length})</CardTitle>
            </CardHeader>
            <CardContent>
              <AnimatePresence>
                {items.map((item, index) => (
                  <motion.div
                    key={item.product.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, x: -100 }}
                    transition={{ delay: index * 0.05 }}
                  >
                    <div className="flex gap-4 py-4">
                      <Link href={`/product/${item.product.id}`}>
                        <img
                          src={item.product.image}  // ✅ FIXED
                          alt={item.product.name}
                          className="h-24 w-24 rounded-lg object-cover transition-opacity hover:opacity-80"
                        />
                      </Link>

                      <div className="flex flex-1 flex-col">
                        <div className="flex items-start justify-between">
                          <div>
                            <Link href={`/product/${item.product.id}`}>
                              <h3 className="font-semibold hover:text-primary">
                                {item.product.name}
                              </h3>
                            </Link>

                            <p className="text-sm text-muted-foreground">
                              {item.product.category ?? "General"} {/* ✅ safe */}
                            </p>

                            <p className="mt-1 text-sm">
                              SKU: {item.product?.sku ?? "N/A"} {/* ✅ FIXED */}
                            </p>
                          </div>

                          <Button
                            variant="ghost"
                            size="icon"
                            className="text-muted-foreground hover:text-destructive"
                            onClick={() => removeItem(item.product.id)}
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>

                        <div className="mt-auto flex items-center justify-between pt-2">
                          <div className="flex items-center gap-2">
                            <Button
                              variant="outline"
                              size="icon"
                              className="h-8 w-8"
                              onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                            >
                              <Minus className="h-3 w-3" />
                            </Button>

                            <Input
                              type="number"
                              value={item.quantity}
                              onChange={(e) =>
                                updateQuantity(item.product.id, parseInt(e.target.value) || 1)
                              }
                              className="h-8 w-16 text-center"
                              min={1}
                            />

                            <Button
                              variant="outline"
                              size="icon"
                              className="h-8 w-8"
                              onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                            >
                              <Plus className="h-3 w-3" />
                            </Button>
                          </div>

                          <div className="text-right">
                            <p className="font-semibold">
                              {formatPrice(item.product.price * item.quantity)}
                            </p>

                            {item.quantity > 1 && (
                              <p className="text-xs text-muted-foreground">
                                {formatPrice(item.product.price)} each
                              </p>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>

                    {index < items.length - 1 && <Separator />}
                  </motion.div>
                ))}
              </AnimatePresence>
            </CardContent>
          </Card>

          <div className="mt-4">
            <Button variant="outline" asChild>
              <Link href="/products">
                <ArrowRight className="mr-2 h-4 w-4 rotate-180" />
                Continue Shopping
              </Link>
            </Button>
          </div>
        </div>

        {/* RIGHT SIDE SAME (NO CHANGE NEEDED) */}
        <div className="lg:col-span-1">
          <Card className="sticky top-24">
            <CardHeader>
              <CardTitle>Order Summary</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">

              <div className="flex gap-2">
                <div className="relative flex-1">
                  <Tag className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    placeholder="Coupon code"
                    value={couponCode}
                    onChange={(e) => setCouponCode(e.target.value)}
                    className="pl-9"
                  />
                </div>
                <Button variant="outline">Apply</Button>
              </div>

              <Separator />

              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Subtotal</span>
                  <span>{formatPrice(getSubtotal())}</span>
                </div>

                <div className="flex justify-between">
                  <span className="text-muted-foreground">Shipping</span>
                  <span>
                    {getShipping() === 0 ? "Free" : formatPrice(getShipping())}
                  </span>
                </div>

                <div className="flex justify-between">
                  <span className="text-muted-foreground">Tax</span>
                  <span>{formatPrice(getTax())}</span>
                </div>
              </div>

              <Separator />

              <div className="flex justify-between text-lg font-semibold">
                <span>Total</span>
                <span>{formatPrice(getTotal())}</span>
              </div>

              <Button asChild className="w-full" size="lg">
                <Link href="/checkout">
                  Proceed to Checkout
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>

            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}