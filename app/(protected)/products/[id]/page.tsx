import { notFound } from "next/navigation";
import Link from "next/link";
import { RiArrowLeftLine, RiCheckLine } from "react-icons/ri";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ProductImageGallery from "@/components/products/ProductImageGallery";
import AddToCart from "@/components/products/AddToCart";
import ProductCard from "@/components/products/ProductCard";
import { PRODUCTS } from "@/constants";

interface ProductDetailPageProps {
  params: { id: string };
}

export async function generateStaticParams() {
  return PRODUCTS.map((p) => ({ id: p.id }));
}

export async function generateMetadata({ params }: ProductDetailPageProps) {
  const product = PRODUCTS.find((p) => p.id === params.id);
  if (!product) return {};
  return {
    title: `${product.name} — VLAD Store`,
    description: product.description,
  };
}

export default function ProductDetailPage({ params }: ProductDetailPageProps) {
  const product = PRODUCTS.find((p) => p.id === params.id);
  if (!product) notFound();

  // Related — same category, exclude current, max 4
  const related = PRODUCTS.filter(
    (p) => p.id !== product.id && p.category === product.category
  ).slice(0, 4);

  // Fallback to other products if same-category has fewer than 2
  const relatedProducts =
    related.length >= 2
      ? related
      : PRODUCTS.filter((p) => p.id !== product.id).slice(0, 4);

  return (
    <main className="bg-[#0a0a0a] min-h-screen">
      <Navbar />

      {/* ── Breadcrumb ── */}
      <section className="pt-28 pb-6 px-6 border-b border-[#1c1c1c]">
        <div className="max-w-7xl mx-auto flex items-center gap-3">
          <Link
            href="/products"
            className="inline-flex items-center gap-2 text-[#4a4a4a] text-[10px] uppercase tracking-[0.3em] hover:text-[#ff4500] transition-colors no-underline"
          >
            <RiArrowLeftLine size={12} /> Products
          </Link>
          <span className="text-[#2a2a2a] text-[10px]">/</span>
          <span className="text-[#ff4500] text-[10px] uppercase tracking-[0.3em]">
            {product.category}
          </span>
          <span className="text-[#2a2a2a] text-[10px]">/</span>
          <span className="text-[#4a4a4a] text-[10px] uppercase tracking-[0.3em] truncate max-w-40">
            {product.name}
          </span>
        </div>
      </section>

      {/* ── Product Main ── */}
      <section className="py-16 px-6 border-b border-[#1c1c1c]">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16">

          {/* Left — Gallery */}
          <ProductImageGallery
            imageCount={product.images}
            productName={product.name}
          />

          {/* Right — Info */}
          <div className="flex flex-col gap-8">

            {/* Tag + name */}
            <div className="flex flex-col gap-4">
              <div className="flex items-center gap-3">
                <span className="w-6 h-px bg-[#ff4500] block shrink-0" />
                <span className="text-[#ff4500] text-[9px] font-bold uppercase tracking-[0.4em]">
                  {product.tag}
                </span>
              </div>

              <h1
                className="text-[#f5f5f5] font-black uppercase leading-[0.92] tracking-tight"
                style={{ fontSize: "clamp(2rem, 4vw, 3.5rem)" }}
              >
                {product.name}
              </h1>

              <span className="text-[#4a4a4a] text-[10px] uppercase tracking-[0.25em]">
                {product.category}
              </span>
            </div>

            {/* Description */}
            <p className="text-[#4a4a4a] text-sm leading-[1.9] border-t border-[#1c1c1c] pt-8">
              {product.description}
            </p>

            {/* Add to cart + variant selector */}
            <AddToCart variants={product.variants} price={product.price} />

            {/* Product details */}
            <div className="flex flex-col gap-5 border-t border-[#1c1c1c] pt-8">
              <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#f5f5f5]">
                Product Details
              </span>
              <ul className="flex flex-col gap-3">
                {product.details.map((detail) => (
                  <li key={detail} className="flex items-start gap-3">
                    <RiCheckLine size={13} className="text-[#ff4500] shrink-0 mt-0.5" />
                    <span className="text-[#4a4a4a] text-sm leading-relaxed">
                      {detail}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ── Related Products ── */}
      {relatedProducts.length > 0 && (
        <section className="py-20 px-6">
          <div className="max-w-7xl mx-auto">

            <div className="flex items-center gap-3 mb-12">
              <span className="w-8 h-px bg-[#ff4500] block shrink-0" />
              <span className="text-[#ff4500] text-[10px] font-semibold uppercase tracking-[0.4em]">
                You May Also Like
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-[#1c1c1c]">
              {relatedProducts.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        </section>
      )}

      <Footer />
    </main>
  );
}