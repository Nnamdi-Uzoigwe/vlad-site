"use client";

import { BillingCycle } from "@/constants";

interface BillingToggleProps {
  cycle: BillingCycle;
  onChange: (cycle: BillingCycle) => void;
}

export default function BillingToggle({ cycle, onChange }: BillingToggleProps) {
  return (
    <div className="flex items-center gap-4">
      <button
        onClick={() => onChange("monthly")}
        className={`text-[11px] uppercase tracking-[0.3em] font-bold transition-colors duration-200 ${
          cycle === "monthly" ? "text-[#f5f5f5]" : "text-[#4a4a4a]"
        }`}
      >
        Monthly
      </button>

      {/* Toggle track */}
      <button
        onClick={() => onChange(cycle === "monthly" ? "yearly" : "monthly")}
        className="relative w-12 h-6 bg-[#1c1c1c] border border-[#2a2a2a] flex items-center px-1 transition-colors duration-200"
        aria-label="Toggle billing cycle"
      >
        <span
          className={`w-4 h-4 bg-[#ff4500] block transition-transform duration-200 ${
            cycle === "yearly" ? "translate-x-6" : "translate-x-0"
          }`}
        />
      </button>

      <div className="flex items-center gap-2">
        <button
          onClick={() => onChange("yearly")}
          className={`text-[11px] uppercase tracking-[0.3em] font-bold transition-colors duration-200 ${
            cycle === "yearly" ? "text-[#f5f5f5]" : "text-[#4a4a4a]"
          }`}
        >
          Yearly
        </button>
        {/* Save badge */}
        <span className="text-[9px] uppercase tracking-[0.2em] font-bold text-[#0a0a0a] bg-[#ff4500] px-2 py-0.5">
          Save 2 months
        </span>
      </div>
    </div>
  );
}