import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ProductGrid from "@/components/products/ProductGrid";

export const metadata = {
  title: "Products — VLAD Store",
  description: "Browse the full VLAD catalogue. Members only.",
};

export default function ProductsPage() {
  return (
    <main className="bg-[#0a0a0a] min-h-screen">
      <Navbar />

      {/* ── Page Header ── */}
      <section className="pt-40 pb-16 px-6 border-b border-[#1c1c1c]">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-3 mb-8">
            <span className="w-8 h-px bg-[#ff4500] block shrink-0" />
            <span className="text-[#ff4500] text-[10px] font-semibold uppercase tracking-[0.4em]">
              Members Catalogue
            </span>
          </div>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <h1
              className="text-[#f5f5f5] font-black uppercase leading-[0.92] tracking-tight"
              style={{ fontSize: "clamp(3rem, 6vw, 5.5rem)" }}
            >
              All <br />
              <span className="text-[#ff4500]">Products.</span>
            </h1>
            <p className="text-[#4a4a4a] text-sm leading-relaxed max-w-xs lg:text-right">
              Every item in this catalogue is available exclusively to approved
              VLAD members.
            </p>
          </div>
        </div>
      </section>

      {/* ── Product Grid + Filters ── */}
      <section className="py-16 px-6">
        <div className="max-w-7xl mx-auto">
          <ProductGrid />
        </div>
      </section>

      <Footer />
    </main>
  );
}