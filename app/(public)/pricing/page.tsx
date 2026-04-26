import Link from "next/link";
import { RiArrowRightLine, RiLockLine } from "react-icons/ri";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import PricingGrid from "@/components/pricing/PricingGrid";
import FaqAccordion from "@/components/pricing/FaqAccordion";

export const metadata = {
  title: "Pricing — VLAD Store",
  description: "Choose a membership plan that works for you. All plans require admin approval.",
};

export default function PricingPage() {
  return (
    <main className="bg-[#0a0a0a] min-h-screen">
      <Navbar />

      {/* ── Hero ── */}
      <section className="pt-40 pb-24 px-6 border-b border-[#1c1c1c]">
        <div className="max-w-7xl mx-auto">

          <div className="flex items-center gap-3 mb-8">
            <span className="w-8 h-px bg-[#ff4500] block shrink-0" />
            <span className="text-[#ff4500] text-[10px] font-semibold uppercase tracking-[0.4em]">
              Membership Plans
            </span>
          </div>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
            <h1
              className="font-black uppercase text-[#f5f5f5] leading-[0.92] tracking-tight"
              style={{ fontSize: "clamp(3rem, 7vw, 6rem)" }}
            >
              Choose Your <br />
              <span className="text-[#ff4500]">Access.</span>
            </h1>

            <p className="text-[#4a4a4a] text-sm leading-relaxed max-w-sm lg:text-right">
              All plans require an approved application. Once approved, your
              access code is sent by email and billing begins.
            </p>
          </div>
        </div>
      </section>

      {/* ── Plans Grid ── */}
      <section className="py-24 px-6 border-b border-[#1c1c1c]">
        <div className="max-w-7xl mx-auto">
          <PricingGrid />
        </div>
      </section>

      {/* ── Comparison note ── */}
      <section className="py-16 px-6 bg-[#0f0f0f] border-b border-[#1c1c1c]">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8">

            <div className="flex items-center gap-4">
              <RiLockLine size={20} className="text-[#ff4500] shrink-0" />
              <p className="text-[#4a4a4a] text-sm leading-relaxed">
                All plans are subject to admin approval. You will not be charged
                until your application is reviewed and approved.
              </p>
            </div>

            <Link
              href="/register"
              className="shrink-0 flex items-center gap-2 bg-[#ff4500] text-[#0a0a0a] text-[11px] font-black uppercase tracking-[0.3em] px-8 py-4 hover:bg-[#cc3700] transition-colors no-underline"
            >
              Apply Now <RiArrowRightLine size={14} />
            </Link>
          </div>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section className="py-24 px-6 border-b border-[#1c1c1c]">
        <div className="max-w-7xl mx-auto">

          <div className="flex items-center gap-3 mb-6">
            <span className="w-8 h-px bg-[#ff4500] block shrink-0" />
            <span className="text-[#ff4500] text-[10px] font-semibold uppercase tracking-[0.4em]">
              FAQ
            </span>
          </div>

          <h2
            className="font-black uppercase text-[#f5f5f5] leading-[0.92] mb-16"
            style={{ fontSize: "clamp(2rem, 4vw, 3.5rem)" }}
          >
            Common <br /> Questions
          </h2>

          <div className="max-w-3xl">
            <FaqAccordion />
          </div>
        </div>
      </section>

      {/* ── Bottom CTA ── */}
      <section className="py-24 px-6 bg-[#1c1c1c]">
        <div className="max-w-7xl mx-auto flex flex-col items-center text-center gap-8">
          <div className="flex items-center gap-3">
            <span className="w-8 h-px bg-[#ff4500] block shrink-0" />
            <span className="text-[#ff4500] text-[10px] font-semibold uppercase tracking-[0.4em]">
              Ready?
            </span>
            <span className="w-8 h-px bg-[#ff4500] block shrink-0" />
          </div>

          <h2
            className="font-black uppercase text-[#f5f5f5] leading-[0.92]"
            style={{ fontSize: "clamp(2.5rem, 5vw, 5rem)" }}
          >
            Earn Your <br /> Place.
          </h2>

          <p className="text-[#4a4a4a] text-sm leading-relaxed max-w-md">
            Submit your application today. Our team reviews every request
            manually and responds within 48 hours.
          </p>

          <div className="flex flex-col sm:flex-row items-center gap-4 mt-4">
            <Link
              href="/register"
              className="flex items-center gap-2 bg-[#ff4500] text-[#0a0a0a] text-[11px] font-black uppercase tracking-[0.3em] px-10 py-4 hover:bg-[#cc3700] transition-colors no-underline"
            >
              Apply for Access <RiArrowRightLine size={14} />
            </Link>
            <Link
              href="/login"
              className="flex items-center gap-2 border border-[#2a2a2a] text-[#f5f5f5] text-[11px] font-black uppercase tracking-[0.3em] px-10 py-4 hover:border-[#ff4500] hover:text-[#ff4500] transition-colors no-underline"
            >
              Already a Member
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}