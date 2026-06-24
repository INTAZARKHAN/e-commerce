"use client";

import { useState } from "react";

export default function SearchBar() {
  const [query, setQuery] = useState("");

  return (
    <div className="max-w-md mx-auto mb-6">
      <input
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search products..."
        className="w-full border rounded-lg px-4 py-2 outline-none focus:ring-2 focus:ring-black"
      />
    </div>
  );
}