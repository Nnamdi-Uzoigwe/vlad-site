import { HOW_IT_WORKS_STEPS } from "@/constants";

export default function HowItWorks() {
  return (
    <section className="bg-[#1c1c1c] py-24 px-6">
      <div className="max-w-7xl mx-auto">

        {/* Section Header */}
        <div className="mb-16">
          <div className="flex items-center gap-3 mb-4">
            <span className="w-8 h-px bg-[#ff4500]" />
            <span className="text-[#ff4500] text-xs tracking-[0.4em] uppercase font-medium">
              The Process
            </span>
          </div>
          <h2 className="text-[clamp(2rem,5vw,4rem)] font-black uppercase text-[#f5f5f5] leading-tight">
            How It <br /> Works
          </h2>
        </div>

        {/* Steps */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-px bg-[#4a4a4a]">
          {HOW_IT_WORKS_STEPS.map((step, index) => (
            <div
              key={step.step}
              className="bg-[#1c1c1c] p-8 flex flex-col gap-6"
            >
              {/* Step number */}
              <span className="text-[#ff4500] font-black text-5xl leading-none tracking-tight">
                {step.step}
              </span>

              {/* Divider */}
              <div className="w-8 h-px bg-[#4a4a4a]" />

              {/* Title */}
              <h3 className="text-[#f5f5f5] font-bold uppercase tracking-widest text-sm leading-snug">
                {step.title}
              </h3>

              {/* Description */}
              <p className="text-[#4a4a4a] text-sm leading-relaxed tracking-wide">
                {step.description}
              </p>

              {/* Connector arrow — hidden on last item */}
              {index < HOW_IT_WORKS_STEPS.length - 1 && (
                <div className="hidden lg:block absolute right-0 top-1/2" />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}