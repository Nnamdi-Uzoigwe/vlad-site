import Link from "next/link";
import { RiArrowLeftLine } from "react-icons/ri";

export default function NotFound() {
  return (
    <main className="min-h-screen bg-[#0a0a0a] flex flex-col items-center justify-center px-6">

      {/* Logo */}
      <Link href="/" className="flex items-baseline gap-2 no-underline mb-20">
        <span className="text-[#ff4500] font-black text-2xl tracking-[0.25em] uppercase">VLAD</span>
        <span className="text-[#4a4a4a] text-[10px] tracking-[0.3em] uppercase">Store</span>
      </Link>

      {/* 404 display */}
      <div className="flex flex-col items-center gap-8 text-center max-w-md">

        <span
          className="font-black uppercase text-[#1c1c1c] leading-none select-none"
          style={{ fontSize: "clamp(6rem, 20vw, 14rem)" }}
        >
          404
        </span>

        <div className="flex flex-col gap-4 -mt-4">
          <div className="flex items-center justify-center gap-3">
            <span className="w-8 h-px bg-[#ff4500] block shrink-0" />
            <span className="text-[#ff4500] text-[10px] font-semibold uppercase tracking-[0.4em]">
              Page Not Found
            </span>
            <span className="w-8 h-px bg-[#ff4500] block shrink-0" />
          </div>

          <h1 className="text-[#f5f5f5] font-black uppercase text-2xl tracking-tight">
            Nothing Here.
          </h1>

          <p className="text-[#4a4a4a] text-sm leading-relaxed">
            The page you are looking for does not exist, was moved, or is restricted to approved members only.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-center gap-4 mt-4">
          <Link
            href="/"
            className="flex items-center gap-2 bg-[#ff4500] text-[#0a0a0a] text-[11px] font-black uppercase tracking-[0.3em] px-8 py-4 no-underline hover:bg-[#cc3700] transition-colors"
          >
            <RiArrowLeftLine size={14} /> Back to Home
          </Link>
          <Link
            href="/register"
            className="flex items-center gap-2 border border-[#2a2a2a] text-[#f5f5f5] text-[11px] font-black uppercase tracking-[0.3em] px-8 py-4 no-underline hover:border-[#ff4500] hover:text-[#ff4500] transition-colors"
          >
            Apply for Access
          </Link>
        </div>
      </div>
    </main>
  );
}