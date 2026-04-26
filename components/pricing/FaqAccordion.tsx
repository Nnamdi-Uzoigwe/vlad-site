"use client";

import { useState } from "react";
import { RiAddLine, RiSubtractLine } from "react-icons/ri";
import { FAQS } from "@/constants";

export default function FaqAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <div className="flex flex-col divide-y divide-[#1c1c1c]">
      {FAQS.map((faq, i) => {
        const isOpen = openIndex === i;
        return (
          <div key={i} className="py-0">
            <button
              onClick={() => setOpenIndex(isOpen ? null : i)}
              className="w-full flex items-center justify-between gap-6 py-6 text-left group"
            >
              <span
                className={`text-sm font-bold uppercase tracking-[0.15em] transition-colors duration-200 ${
                  isOpen ? "text-[#ff4500]" : "text-[#f5f5f5] group-hover:text-[#ff4500]"
                }`}
              >
                {faq.q}
              </span>
              <span className="text-[#4a4a4a] shrink-0">
                {isOpen ? <RiSubtractLine size={18} /> : <RiAddLine size={18} />}
              </span>
            </button>

            {isOpen && (
              <div className="pb-6">
                <p className="text-[#4a4a4a] text-sm leading-relaxed max-w-2xl">
                  {faq.a}
                </p>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}