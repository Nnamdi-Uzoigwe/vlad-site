import Link from "next/link";
import { RiCheckLine, RiArrowRightLine } from "react-icons/ri";
import { PricingPlan, BillingCycle } from "@/constants";

interface PlanCardProps {
  plan: PricingPlan;
  cycle: BillingCycle;
}

export default function PlanCard({ plan, cycle }: PlanCardProps) {
  const price = cycle === "monthly" ? plan.monthlyPrice : plan.yearlyPrice;
  const perLabel = cycle === "monthly" ? "/ month" : "/ year";

  return (
    <div
      className={`
        relative flex flex-col
        border transition-colors duration-200
        ${
          plan.highlighted
            ? "bg-[#0f0f0f] border-[#ff4500]"
            : "bg-[#0a0a0a] border-[#1c1c1c]"
        }
      `}
    >
      {/* Top tag */}
      {plan.tag && (
        <div className="absolute -top-px left-0 right-0 flex justify-center">
          <span className="bg-[#ff4500] text-[#0a0a0a] text-[9px] font-black uppercase tracking-[0.3em] px-4 py-1">
            {plan.tag}
          </span>
        </div>
      )}

      <div className={`flex flex-col gap-8 p-8 flex-1 ${plan.tag ? "pt-10" : ""}`}>

        {/* Plan name + description */}
        <div className="flex flex-col gap-3">
          <div className="flex items-center gap-3">
            <span className="w-5 h-px bg-[#ff4500] block shrink-0" />
            <h3 className="text-[10px] font-bold uppercase tracking-[0.35em] text-[#ff4500]">
              {plan.name}
            </h3>
          </div>
          <p className="text-[#4a4a4a] text-sm leading-relaxed">
            {plan.description}
          </p>
        </div>

        {/* Price */}
        <div className="flex items-end gap-2 border-t border-[#1c1c1c] pt-8">
          <span className="text-[#4a4a4a] text-lg font-bold self-start mt-1">$</span>
          <span className="text-[#f5f5f5] font-black leading-none" style={{ fontSize: "clamp(2.5rem, 4vw, 3.5rem)" }}>
            {price}
          </span>
          <span className="text-[#4a4a4a] text-xs uppercase tracking-[0.2em] mb-1">
            {perLabel}
          </span>
        </div>

        {/* Features */}
        <ul className="flex flex-col gap-4">
          {plan.features.map((feature) => (
            <li key={feature} className="flex items-start gap-3">
              <RiCheckLine
                size={14}
                className="text-[#ff4500] shrink-0 mt-0.5"
              />
              <span className="text-[#4a4a4a] text-sm leading-snug">
                {feature}
              </span>
            </li>
          ))}
        </ul>

        {/* CTA */}
        <div className="mt-auto pt-4">
          <Link
            href="/register"
            className={`
              w-full flex items-center justify-center gap-2
              text-[11px] font-black uppercase tracking-[0.3em]
              py-4 px-6 transition-colors duration-200 no-underline
              ${
                plan.highlighted
                  ? "bg-[#ff4500] text-[#0a0a0a] hover:bg-[#cc3700]"
                  : "border border-[#2a2a2a] text-[#f5f5f5] hover:border-[#ff4500] hover:text-[#ff4500]"
              }
            `}
          >
            {plan.cta} <RiArrowRightLine size={14} />
          </Link>
        </div>
      </div>
    </div>
  );
}