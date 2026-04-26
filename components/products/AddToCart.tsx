"use client";

import { useState } from "react";
import { RiShoppingBagLine, RiArrowRightLine } from "react-icons/ri";
import { ProductVariant } from "@/constants";

interface AddToCartProps {
  variants: ProductVariant[];
  price: number;
}

export default function AddToCart({ variants, price }: AddToCartProps) {
  const [selectedVariant, setSelectedVariant] = useState<string | null>(null);
  const [added, setAdded] = useState(false);
  const [error, setError] = useState(false);

  async function handleAddToCart() {
    if (!selectedVariant) {
      setError(true);
      return;
    }
    setError(false);
    // TODO: connect to NestJS cart endpoint
    await new Promise((r) => setTimeout(r, 800));
    setAdded(true);
    setTimeout(() => setAdded(false), 3000);
  }

  return (
    <div className="flex flex-col gap-6">

      {/* Variant selector */}
      <div className="flex flex-col gap-3">
        <div className="flex items-center justify-between">
          <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#f5f5f5]">
            Select Option
          </span>
          {error && (
            <span className="text-[10px] uppercase tracking-[0.2em] text-red-500">
              Please select an option
            </span>
          )}
        </div>

        <div className="flex flex-wrap gap-2">
          {variants.map((variant) => (
            <button
              key={variant.label}
              disabled={!variant.available}
              onClick={() => {
                setSelectedVariant(variant.label);
                setError(false);
              }}
              className={`
                px-4 py-2 text-[11px] font-bold uppercase tracking-[0.2em]
                border transition-colors duration-200
                ${!variant.available
                  ? "border-[#1c1c1c] text-[#2a2a2a] cursor-not-allowed line-through"
                  : selectedVariant === variant.label
                  ? "border-[#ff4500] text-[#ff4500] bg-[#ff4500]/5"
                  : "border-[#2a2a2a] text-[#4a4a4a] hover:border-[#4a4a4a] hover:text-[#f5f5f5]"
                }
              `}
            >
              {variant.label}
            </button>
          ))}
        </div>
      </div>

      {/* Price */}
      <div className="flex items-end gap-2 border-t border-[#1c1c1c] pt-6">
        <span className="text-[#4a4a4a] text-base font-bold self-start mt-1">$</span>
        <span
          className="text-[#f5f5f5] font-black leading-none"
          style={{ fontSize: "clamp(2rem, 3vw, 2.8rem)" }}
        >
          {price.toLocaleString()}
        </span>
      </div>

      {/* Add to cart button */}
      <button
        onClick={handleAddToCart}
        className={`
          w-full flex items-center justify-center gap-3
          text-[11px] font-black uppercase tracking-[0.3em] py-4
          transition-colors duration-200
          ${added
            ? "bg-[#1c1c1c] text-[#ff4500] border border-[#ff4500]"
            : "bg-[#ff4500] text-[#0a0a0a] hover:bg-[#cc3700]"
          }
        `}
      >
        {added ? (
          <>Added to Cart <RiArrowRightLine size={14} /></>
        ) : (
          <>Add to Cart <RiShoppingBagLine size={14} /></>
        )}
      </button>
    </div>
  );
}