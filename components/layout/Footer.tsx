import Link from "next/link";
import { RiArrowRightUpLine } from "react-icons/ri";

export default function Footer() {
  return (
    <footer className="bg-[#0a0a0a] border-t border-[#1c1c1c]">
      <div className="max-w-7xl mx-auto px-6 py-16">

        {/* Top Row */}
        <div className="flex flex-col md:flex-row justify-between gap-12 mb-16">

          {/* Brand */}
          <div className="flex flex-col gap-4 max-w-xs">
            <span className="text-[#ff4500] font-black text-3xl tracking-widest uppercase">
              VLAD
            </span>
            <p className="text-[#4a4a4a] text-sm leading-relaxed tracking-wide">
              A members-only store. Curated products, exclusive access, approved members only.
            </p>
          </div>

          {/* Links Grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-10 text-sm">

            <div className="flex flex-col gap-4">
              <span className="text-[#ff4500] uppercase tracking-widest text-xs font-bold">
                Navigate
              </span>
              {[
                { label: "Home", href: "/" },
                { label: "Pricing", href: "/pricing" },
                { label: "Blog", href: "/blog" },
              ].map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  className="text-[#4a4a4a] uppercase tracking-widest hover:text-[#f5f5f5] transition-colors"
                >
                  {l.label}
                </Link>
              ))}
            </div>

            <div className="flex flex-col gap-4">
              <span className="text-[#ff4500] uppercase tracking-widest text-xs font-bold">
                Account
              </span>
              {[
                { label: "Login", href: "/login" },
                { label: "Register", href: "/register" },
                { label: "Dashboard", href: "/account/dashboard" },
              ].map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  className="text-[#4a4a4a] uppercase tracking-widest hover:text-[#f5f5f5] transition-colors"
                >
                  {l.label}
                </Link>
              ))}
            </div>

            <div className="flex flex-col gap-4">
              <span className="text-[#ff4500] uppercase tracking-widest text-xs font-bold">
                Legal
              </span>
              {[
                { label: "Terms of Use", href: "/terms" },
                { label: "Privacy Policy", href: "/privacy" },
              ].map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  className="text-[#4a4a4a] uppercase tracking-widest hover:text-[#f5f5f5] transition-colors"
                >
                  {l.label}
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-[#1c1c1c] pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-[#4a4a4a] text-xs tracking-widest uppercase">
            &copy; {new Date().getFullYear()} VLAD Store. All rights reserved.
          </p>
          <Link
            href="/register"
            className="flex items-center gap-2 text-xs uppercase tracking-widest text-[#ff4500] hover:text-[#f5f5f5] transition-colors"
          >
            Apply for Access <RiArrowRightUpLine size={14} />
          </Link>
        </div>
      </div>
    </footer>
  );
}