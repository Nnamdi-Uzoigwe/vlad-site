"use client";

import { useState, useMemo } from "react";
import { PRODUCTS, ProductCategory, ProductSortOption } from "@/constants";
import ProductCard from "./ProductCard";
import ProductFilters from "./ProductFilters";

export default function ProductGrid() {
  const [activeCategory, setActiveCategory] = useState<ProductCategory>("All");
  const [activeSort, setActiveSort] = useState<ProductSortOption>("newest");

  const filtered = useMemo(() => {
    let result = [...PRODUCTS];

    // Filter
    if (activeCategory !== "All") {
      result = result.filter((p) => p.category === activeCategory);
    }

    // Sort
    switch (activeSort) {
      case "price-asc":
        result.sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        result.sort((a, b) => b.price - a.price);
        break;
      case "newest":
      default:
        result.sort(
          (a, b) =>
            new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
        );
        break;
    }

    return result;
  }, [activeCategory, activeSort]);

  return (
    <div className="flex flex-col gap-10">
      <ProductFilters
        activeCategory={activeCategory}
        activeSort={activeSort}
        totalCount={filtered.length}
        onCategoryChange={setActiveCategory}
        onSortChange={setActiveSort}
      />

      {filtered.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-32 gap-4">
          <p className="text-[#f5f5f5] text-sm font-bold uppercase tracking-[0.25em]">
            No Products Found
          </p>
          <p className="text-[#4a4a4a] text-sm">
            Try a different category.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-[#1c1c1c]">
          {filtered.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}