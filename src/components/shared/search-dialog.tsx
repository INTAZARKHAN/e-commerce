'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Search, X } from 'lucide-react';
import { Dialog, DialogContent } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { useUI } from '@/lib/context/ui-context';
import { searchProducts } from '@/lib/data/products';
import { Product } from '@/lib/types';
import { formatPrice } from '@/lib/utils';

export function SearchDialog() {
  const router = useRouter();
  const { isSearchOpen, closeSearch } = useUI();
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<Product[]>([]);

  useEffect(() => {
    if (query.length > 1) {
      const searchResults = searchProducts(query);
      setResults(searchResults.slice(0, 6));
    } else {
      setResults([]);
    }
  }, [query]);

  const handleSelect = (productId: string) => {
    router.push(`/product/${productId}`);
    closeSearch();
    setQuery('');
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      router.push(`/products?search=${encodeURIComponent(query)}`);
      closeSearch();
      setQuery('');
    }
  };

  return (
    <Dialog open={isSearchOpen} onOpenChange={closeSearch}>
      <DialogContent className="gap-0 p-0 sm:max-w-xl">
        <form onSubmit={handleSearch}>
          <div className="flex items-center border-b px-4">
            <Search className="h-5 w-5 shrink-0 text-muted-foreground" />
            <Input
              value={query}
              onChange={e => setQuery(e.target.value)}
              placeholder="Search products..."
              className="border-0 focus-visible:ring-0"
              autoFocus
            />
            {query && (
              <button type="button" onClick={() => setQuery('')} className="p-1">
                <X className="h-4 w-4 text-muted-foreground" />
              </button>
            )}
          </div>
        </form>

        {results.length > 0 && (
          <div className="max-h-[400px] overflow-y-auto p-2">
            {results.map(product => (
              <button
                key={product.id}
                onClick={() => handleSelect(product.id)}
                className="flex w-full items-center gap-4 rounded-lg p-3 text-left transition-colors hover:bg-accent"
              >
                <img
                  src={product.images[0]}
                  alt={product.name}
                  className="h-12 w-12 rounded-md object-cover"
                />
                <div className="flex-1 overflow-hidden">
                  <p className="truncate font-medium">{product.name}</p>
                  <p className="text-sm text-muted-foreground">{product.category}</p>
                </div>
                <p className="font-semibold">{formatPrice(product.price)}</p>
              </button>
            ))}
          </div>
        )}

        {query.length > 1 && results.length === 0 && (
          <div className="p-8 text-center">
            <p className="text-muted-foreground">No products found for &quot;{query}&quot;</p>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}