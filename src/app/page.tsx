'use client';

import React from 'react';
import { Navbar } from '@/components/site/navbar';
import { ProductCard } from '@/components/product/product-card';
import { products } from '@/lib/data/products';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { ChatBox } from '@/components/chat/chat-box';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">

      {/* NAVBAR */}
      <Navbar />

      {/* HERO SECTION */}
      <section className="container py-12 md:py-20 flex flex-col items-center text-center">
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight max-w-2xl">
          Discover the Best Products Online
        </h1>

        <p className="mt-4 text-muted-foreground max-w-xl">
          Shop trending items, best deals, and premium quality products at unbeatable prices.
        </p>

        <div className="mt-6 flex gap-4">
          <Link href="/products">
            <Button size="lg">Shop Now</Button>
          </Link>

          <Link href="/products?sale=true">
            <Button size="lg" variant="outline">
              View Deals
            </Button>
          </Link>
        </div>
      </section>

      {/* FEATURED PRODUCTS */}
      <section className="container pb-16">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-semibold">
            Featured Products
          </h2>

          <Link href="/products">
            <Button variant="ghost">View All</Button>
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {products.slice(0, 8).map((product) => (
            <ProductCard
              key={product.id}
              product={product}
            />
          ))}
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="bg-muted py-16 text-center">
        <h2 className="text-3xl font-bold">
          Start Shopping Today
        </h2>

        <p className="mt-2 text-muted-foreground">
          Thousands of products waiting for you
        </p>

        <Link href="/products">
          <Button className="mt-6" size="lg">
            Browse Products
          </Button>
        </Link>
      </section>

      {/* CHATBOX */}
      <ChatBox />

    </div>
  );
}