"use client";

import { useState } from "react";
import BillingToggle from "./BillingToggle";
import PlanCard from "./PlanCard";
import { PRICING_PLANS, BillingCycle } from "@/constants";

export default function PricingGrid() {
  const [cycle, setCycle] = useState<BillingCycle>("monthly");

  return (
    <div className="flex flex-col gap-12">
      {/* Toggle */}
      <div className="flex justify-center">
        <BillingToggle cycle={cycle} onChange={setCycle} />
      </div>

      {/* Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-[#1c1c1c]">
        {PRICING_PLANS.map((plan) => (
          <PlanCard key={plan.id} plan={plan} cycle={cycle} />
        ))}
      </div>
    </div>
  );
}