"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  RiDashboardLine,
  RiUserLine,
  RiShoppingBagLine,
  RiBox3Line,
  RiArticleLine,
  RiLogoutBoxLine,
} from "react-icons/ri";

const ADMIN_NAV = [
  { label: "Overview", href: "/admin/dashboard", icon: RiDashboardLine },
  { label: "Users", href: "/admin/users", icon: RiUserLine },
  { label: "Orders", href: "/admin/orders", icon: RiShoppingBagLine },
  { label: "Products", href: "/admin/products", icon: RiBox3Line },
  { label: "Blog", href: "/admin/blog", icon: RiArticleLine },
];

export default function AdminSidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-full lg:w-56 shrink-0 flex flex-col gap-1">
      {/* Brand */}
      <div className="mb-8 hidden lg:flex items-center gap-3">
        <Link href="/" className="flex items-baseline gap-2 no-underline">
          <span className="text-[#ff4500] font-black text-xl tracking-[0.25em] uppercase">VLAD</span>
          <span className="text-[#4a4a4a] text-[10px] tracking-[0.3em] uppercase">Admin</span>
        </Link>
      </div>

      <nav className="flex flex-row lg:flex-col gap-1">
        {ADMIN_NAV.map(({ label, href, icon: Icon }) => {
          const active = pathname === href;
          return (
            <Link
              key={href}
              href={href}
              className={`
                flex items-center gap-3 px-4 py-3 text-[11px] font-bold
                uppercase tracking-[0.2em] no-underline border
                transition-colors duration-200
                ${active
                  ? "border-[#ff4500] text-[#ff4500] bg-[#ff4500]/5"
                  : "border-transparent text-[#4a4a4a] hover:text-[#f5f5f5] hover:border-[#2a2a2a]"
                }
              `}
            >
              <Icon size={15} />
              <span className="hidden sm:block">{label}</span>
            </Link>
          );
        })}
      </nav>

      <button
        className="flex items-center gap-3 px-4 py-3 text-[11px] font-bold uppercase tracking-[0.2em]
          text-[#4a4a4a] hover:text-red-500 border border-transparent
          hover:border-red-500/30 transition-colors duration-200 mt-auto lg:mt-8"
        onClick={() => { /* TODO: admin logout */ }}
      >
        <RiLogoutBoxLine size={15} />
        <span className="hidden sm:block">Logout</span>
      </button>
    </aside>
  );
}