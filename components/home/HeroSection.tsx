import Link from "next/link";
import { RiArrowRightLine, RiLockLine } from "react-icons/ri";

export default function HeroSection() {
  return (
    <section className="min-h-screen bg-[#0a0a0a] flex flex-col justify-center px-6 pt-16">
      <div className="max-w-7xl mx-auto w-full">

        {/* Top label */}
        <div className="flex items-center gap-3 mt-3 mb-10">
          <span className="w-8 h-px bg-[#ff4500]" />
          <span className="text-[#ff4500] text-xs tracking-[0.4em] uppercase font-medium">
            Members Only
          </span>
        </div>

        {/* Headline */}
        <h1 className="text-[clamp(3rem,9vw,8rem)] font-black uppercase leading-[0.9] tracking-tight text-[#f5f5f5] mb-8">
          Access <br />
          <span className="text-[#ff4500]">Earned.</span>
          <br />
          Not Given.
        </h1>

        {/* Sub */}
        <p className="text-[#4a4a4a] text-base md:text-lg max-w-lg leading-relaxed tracking-wide mb-12">
          VLAD is a curated, approval-based store. Submit your details, get reviewed,
          and if approved — receive your exclusive access code by mail.
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
          <Link
            href="/register"
            className="flex items-center gap-3 bg-[#ff4500] text-[#0a0a0a] text-sm font-black uppercase tracking-widest px-8 py-4 hover:bg-[#cc3700] transition-colors duration-200"
          >
            Apply for Access <RiArrowRightLine size={18} />
          </Link>
          <Link
            href="/pricing"
            className="flex items-center gap-3 border border-[#1c1c1c] text-[#f5f5f5] text-sm uppercase tracking-widest px-8 py-4 hover:border-[#ff4500] hover:text-[#ff4500] transition-colors duration-200"
          >
            View Pricing
          </Link>
        </div>

        {/* Trust line */}
        <div className="flex items-center gap-2 mt-12">
          <RiLockLine size={14} className="text-[#4a4a4a]" />
          <span className="text-[#4a4a4a] text-xs tracking-widest uppercase">
            Products are hidden until your membership is approved
          </span>
        </div>

        {/* Horizontal rule with stat strip */}
        <div className="border-t border-[#1c1c1c] mt-20 pt-10 grid grid-cols-2 md:grid-cols-4 gap-8">
          {[
            { label: "Members Active", value: "1,200+" },
            { label: "Products Listed", value: "340+" },
            { label: "Orders Fulfilled", value: "8,900+" },
            { label: "Approval Rate", value: "Selective" },
          ].map((stat) => (
            <div key={stat.label} className="flex flex-col gap-1">
              <span className="text-[#f5f5f5] text-2xl font-black tracking-tight">
                {stat.value}
              </span>
              <span className="text-[#4a4a4a] text-xs uppercase tracking-widest">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

