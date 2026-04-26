"use client";

import { ProductCategory, ProductSortOption, PRODUCT_CATEGORIES, PRODUCT_SORT_OPTIONS } from "@/constants";
import { RiEqualizerLine } from "react-icons/ri";

interface ProductFiltersProps {
  activeCategory: ProductCategory;
  activeSort: ProductSortOption;
  totalCount: number;
  onCategoryChange: (cat: ProductCategory) => void;
  onSortChange: (sort: ProductSortOption) => void;
}

export default function ProductFilters({
  activeCategory,
  activeSort,
  totalCount,
  onCategoryChange,
  onSortChange,
}: ProductFiltersProps) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 pb-8 border-b border-[#1c1c1c]">

      {/* Category pills */}
      <div className="flex items-center gap-2 flex-wrap">
        {PRODUCT_CATEGORIES.map((cat) => (
          <button
            key={cat}
            onClick={() => onCategoryChange(cat)}
            className={`
              text-[10px] font-bold uppercase tracking-[0.25em] px-4 py-2
              border transition-colors duration-200
              ${
                activeCategory === cat
                  ? "border-[#ff4500] text-[#ff4500] bg-[#ff4500]/5"
                  : "border-[#2a2a2a] text-[#4a4a4a] hover:border-[#4a4a4a] hover:text-[#f5f5f5]"
              }
            `}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Right — count + sort */}
      <div className="flex items-center gap-5 shrink-0">
        <span className="text-[#4a4a4a] text-[10px] uppercase tracking-[0.25em]">
          {totalCount} {totalCount === 1 ? "product" : "products"}
        </span>

        <div className="flex items-center gap-2 border border-[#2a2a2a] px-3 py-2">
          <RiEqualizerLine size={13} className="text-[#4a4a4a]" />
          <select
            value={activeSort}
            onChange={(e) => onSortChange(e.target.value as ProductSortOption)}
            className="bg-transparent text-[#f5f5f5] text-[10px] uppercase tracking-[0.2em] outline-none cursor-pointer"
          >
            {PRODUCT_SORT_OPTIONS.map((opt) => (
              <option
                key={opt.value}
                value={opt.value}
                className="bg-[#1c1c1c] text-[#f5f5f5]"
              >
                {opt.label}
              </option>
            ))}
          </select>
        </div>
      </div>
    </div>
  );
}