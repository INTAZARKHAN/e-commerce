"use client";

import Link from "next/link";
import { useCart } from "@/lib/context/cart-context";

export default function ProductCard({ product }: any) {
  const { addToCart } = useCart();

  return (
    <div className="border p-3 rounded-xl">
      <img src={product.image} />
      <h2>{product.name}</h2>
      <p>${product.price}</p>

      <button
        onClick={() => addToCart(product)}
        className="bg-black text-white px-3 py-1 mt-2"
      >
        Add to Cart
      </button>

      <Link href={`/product/${product.id}`}>View</Link>
    </div>
  );
}