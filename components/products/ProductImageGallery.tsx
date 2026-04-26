"use client";

import { useState } from "react";

interface ProductImageGalleryProps {
  imageCount: number;
  productName: string;
}

export default function ProductImageGallery({
  imageCount,
  productName,
}: ProductImageGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const slots = Array.from({ length: imageCount });

  return (
    <div className="flex flex-col gap-4">
      {/* Main image */}
      <div className="w-full aspect-square bg-[#111111] border border-[#1c1c1c] flex items-center justify-center">
        {/* Replace with <Image /> when real images are available */}
        <div className="flex flex-col items-center gap-3">
          <div className="w-20 h-20 border border-[#2a2a2a]" />
          <span className="text-[#2a2a2a] text-[10px] uppercase tracking-[0.3em]">
            {productName} — {activeIndex + 1}/{imageCount}
          </span>
        </div>
      </div>

      {/* Thumbnails */}
      {imageCount > 1 && (
        <div className="flex gap-3">
          {slots.map((_, i) => (
            <button
              key={i}
              onClick={() => setActiveIndex(i)}
              className={`
                w-16 h-16 bg-[#111111] border flex items-center justify-center shrink-0
                transition-colors duration-200
                ${
                  activeIndex === i
                    ? "border-[#ff4500]"
                    : "border-[#1c1c1c] hover:border-[#4a4a4a]"
                }
              `}
              aria-label={`Image ${i + 1}`}
            >
              <div className="w-6 h-6 border border-[#2a2a2a]" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}