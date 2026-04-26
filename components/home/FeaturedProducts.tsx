"use client";

import Link from "next/link";
import { RiLockLine, RiArrowRightLine } from "react-icons/ri";
import { MOCK_PRODUCTS } from "@/constants";

// Replace with actual auth state
const isLoggedIn = false;

export default function FeaturedProducts() {
  return (
    <section className="bg-[#0a0a0a] py-24 px-6 border-t border-[#1c1c1c]">
      <div className="max-w-7xl mx-auto">

        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <span className="w-8 h-px bg-[#ff4500]" />
              <span className="text-[#ff4500] text-xs tracking-[0.4em] uppercase font-medium">
                Catalogue
              </span>
            </div>
            <h2 className="text-[clamp(2rem,5vw,4rem)] font-black uppercase text-[#f5f5f5] leading-tight">
              Featured <br /> Products
            </h2>
          </div>

          {isLoggedIn && (
            <Link
              href="/products"
              className="flex items-center gap-2 text-sm uppercase tracking-widest text-[#ff4500] hover:text-[#f5f5f5] transition-colors"
            >
              View All <RiArrowRightLine size={16} />
            </Link>
          )}
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-[#1c1c1c]">
          {MOCK_PRODUCTS.map((product) => (
            <ProductTile
              key={product.id}
              product={product}
              isLoggedIn={isLoggedIn}
            />
          ))}
        </div>

        {/* Guest Gate Banner */}
        {!isLoggedIn && (
          <div className="mt-px bg-[#1a0b1f] border border-[#ff4500] px-8 py-10 flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <RiLockLine size={24} className="text-[#ff4500] shrink-0" />
              <div>
                <p className="text-[#f5f5f5] font-bold uppercase tracking-widest text-sm mb-1">
                  Members Only Catalogue
                </p>
                <p className="text-[#4a4a4a] text-sm tracking-wide">
                  You need an approved account to view full product details and make purchases.
                </p>
              </div>
            </div>
            <Link
              href="/register"
              className="shrink-0 flex items-center gap-2 bg-[#ff4500] text-[#0a0a0a] text-sm font-black uppercase tracking-widest px-6 py-3 hover:bg-[#cc3700] transition-colors"
            >
              Apply Now <RiArrowRightLine size={16} />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}

// ── Sub-component ────────────────────────────────────────────────────
interface ProductTileProps {
  product: { id: string; name: string; price: number; tag: string };
  isLoggedIn: boolean;
}

function ProductTile({ product, isLoggedIn }: ProductTileProps) {
  const content = (
    <div className="bg-[#0a0a0a] p-6 flex flex-col gap-4 h-full group cursor-pointer">
      {/* Placeholder image area */}
      <div className="w-full aspect-square bg-[#1c1c1c] flex items-center justify-center relative overflow-hidden">
        {!isLoggedIn && (
          <div className="absolute inset-0 bg-[#0a0a0a]/60 flex items-center justify-center z-10">
            <RiLockLine size={28} className="text-[#4a4a4a]" />
          </div>
        )}
        {/* Placeholder visual */}
        <div className="w-16 h-16 border border-[#4a4a4a]" />
      </div>

      {/* Tag */}
      <span className="text-[#ff4500] text-[10px] uppercase tracking-[0.3em] font-bold">
        {product.tag}
      </span>

      {/* Name */}
      <p className="text-[#f5f5f5] text-sm uppercase tracking-widest font-bold leading-snug group-hover:text-[#ff4500] transition-colors">
        {isLoggedIn ? product.name : "— — — — —"}
      </p>

      {/* Price */}
      <p className="text-[#4a4a4a] text-sm tracking-widest">
        {isLoggedIn ? `$${product.price.toLocaleString()}` : "Members Only"}
      </p>
    </div>
  );

  if (isLoggedIn) {
    return (
      <Link href={`/products/${product.id}`} className="block">
        {content}
      </Link>
    );
  }

  return (
    <Link href="/register" className="block">
      {content}
    </Link>
  );
}