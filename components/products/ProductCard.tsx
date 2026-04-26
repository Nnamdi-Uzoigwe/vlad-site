import Link from "next/link";
import { RiArrowRightLine } from "react-icons/ri";
import { Product } from "@/constants";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <Link
      href={`/products/${product.id}`}
      className="group bg-[#0a0a0a] border border-[#1c1c1c] flex flex-col no-underline hover:border-[#ff4500] transition-colors duration-200"
    >
      {/* Image placeholder */}
      <div className="w-full aspect-square bg-[#111111] flex items-center justify-center relative overflow-hidden">
        {/* Swap this div for a Next.js <Image /> when real images are available */}
        <div className="w-16 h-16 border border-[#2a2a2a]" />

        {/* New badge */}
        {product.isNew && (
          <span className="absolute top-4 left-4 bg-[#ff4500] text-[#0a0a0a] text-[9px] font-black uppercase tracking-[0.25em] px-2 py-1">
            New
          </span>
        )}
      </div>

      {/* Info */}
      <div className="flex flex-col gap-3 p-5">
        {/* Category tag */}
        <span className="text-[#ff4500] text-[9px] font-bold uppercase tracking-[0.35em]">
          {product.tag}
        </span>

        {/* Name */}
        <h3 className="text-[#f5f5f5] text-sm font-bold uppercase tracking-[0.15em] leading-snug group-hover:text-[#ff4500] transition-colors duration-200">
          {product.name}
        </h3>

        {/* Price + arrow */}
        <div className="flex items-center justify-between mt-1">
          <span className="text-[#4a4a4a] text-sm tracking-wide">
            ${product.price.toLocaleString()}
          </span>
          <RiArrowRightLine
            size={14}
            className="text-[#4a4a4a] group-hover:text-[#ff4500] group-hover:translate-x-1 transition-all duration-200"
          />
        </div>
      </div>
    </Link>
  );
}