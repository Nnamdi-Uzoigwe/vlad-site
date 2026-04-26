"use client";

import { useState } from "react";
import Link from "next/link";
import { RiMenuLine, RiCloseLine, RiShoppingBagLine } from "react-icons/ri";
import { NAV_LINKS } from "@/constants";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  // Replace with real auth state from context/store
  const isLoggedIn = false;

  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-[#0a0a0a] border-b border-[#1c1c1c]">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">

        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <span className="text-[#ff4500] font-black text-2xl tracking-widest uppercase">
            VLAD
          </span>
          <span className="text-[#4a4a4a] text-xs tracking-[0.3em] uppercase mt-1">
            Store
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-10">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-[#f5f5f5] text-sm tracking-widest uppercase hover:text-[#ff4500] transition-colors duration-200"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Desktop Right Actions */}
        <div className="hidden md:flex items-center gap-6">
          {isLoggedIn ? (
            <>
              <Link
                href="/account/cart"
                className="text-[#f5f5f5] hover:text-[#ff4500] transition-colors"
                aria-label="Cart"
              >
                <RiShoppingBagLine size={20} />
              </Link>
              <Link
                href="/account/dashboard"
                className="text-sm text-[#f5f5f5] tracking-widest uppercase border border-[#4a4a4a] px-4 py-2 hover:border-[#ff4500] hover:text-[#ff4500] transition-colors duration-200"
              >
                Account
              </Link>
            </>
          ) : (
            <>
              <Link
                href="/login"
                className="text-sm text-[#f5f5f5] tracking-widest uppercase hover:text-[#ff4500] transition-colors duration-200"
              >
                Login
              </Link>
              <Link
                href="/register"
                className="text-sm tracking-widest uppercase bg-[#ff4500] text-[#0a0a0a] font-bold px-5 py-2 hover:bg-[#cc3700] transition-colors duration-200"
              >
                Apply Now
              </Link>
            </>
          )}
        </div>

        {/* Mobile Menu Toggle */}
        <button
          className="md:hidden text-[#f5f5f5] hover:text-[#ff4500] transition-colors"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          {menuOpen ? <RiCloseLine size={24} /> : <RiMenuLine size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-[#0a0a0a] border-t border-[#1c1c1c] px-6 py-6 flex flex-col gap-6">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="text-[#f5f5f5] text-sm tracking-widest uppercase hover:text-[#ff4500] transition-colors"
            >
              {link.label}
            </Link>
          ))}

          <div className="flex flex-col gap-4 pt-4 border-t border-[#1c1c1c]">
            {isLoggedIn ? (
              <Link
                href="/account/dashboard"
                onClick={() => setMenuOpen(false)}
                className="text-sm tracking-widest uppercase border border-[#4a4a4a] px-4 py-3 text-center text-[#f5f5f5] hover:border-[#ff4500] hover:text-[#ff4500] transition-colors"
              >
                Account
              </Link>
            ) : (
              <>
                <Link
                  href="/login"
                  onClick={() => setMenuOpen(false)}
                  className="text-sm tracking-widest uppercase text-center text-[#f5f5f5] hover:text-[#ff4500] transition-colors"
                >
                  Login
                </Link>
                <Link
                  href="/register"
                  onClick={() => setMenuOpen(false)}
                  className="text-sm tracking-widest uppercase bg-[#ff4500] text-[#0a0a0a] font-bold px-4 py-3 text-center hover:bg-[#cc3700] transition-colors"
                >
                  Apply Now
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
}