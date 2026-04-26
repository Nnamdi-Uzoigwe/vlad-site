import Link from "next/link";
import {
  RiShoppingBagLine,
  RiWalletLine,
  RiShieldCheckLine,
  RiArrowRightLine,
} from "react-icons/ri";
import { ACCOUNT_STATS, ACCOUNT_ORDERS, ORDER_STATUS_COLORS, ORDER_STATUS_LABELS } from "@/constants";
import CopyCodeButton from "@/components/account/CopyCodeButton";

export const metadata = { title: "Dashboard — VLAD Account" };

const STAT_CARDS = [
  {
    label: "Total Orders",
    value: ACCOUNT_STATS.totalOrders.toString(),
    icon: RiShoppingBagLine,
    href: "/account/orders",
  },
  {
    label: "Wallet Balance",
    value: `$${ACCOUNT_STATS.walletBalance.toLocaleString()}`,
    icon: RiWalletLine,
    href: "/account/wallet",
  },
  {
    label: "Membership",
    value: ACCOUNT_STATS.membershipPlan,
    icon: RiShieldCheckLine,
    href: "/pricing",
  },
];

export default function DashboardPage() {
  const recentOrders = ACCOUNT_ORDERS.slice(0, 3);

  return (
    <div className="flex flex-col gap-12">

      {/* Page heading */}
      <div>
        <div className="flex items-center gap-3 mb-4">
          <span className="w-6 h-px bg-[#ff4500] block shrink-0" />
          <span className="text-[#ff4500] text-[10px] font-semibold uppercase tracking-[0.4em]">
            My Account
          </span>
        </div>
        <h1 className="text-[#f5f5f5] font-black uppercase text-4xl tracking-tight leading-none">
          Dashboard
        </h1>
        <p className="text-[#4a4a4a] text-sm mt-3 tracking-wide">
          Member since {ACCOUNT_STATS.memberSince}
        </p>
      </div>

      {/* Stat cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-px bg-[#1c1c1c]">
        {STAT_CARDS.map(({ label, value, icon: Icon, href }) => (
          <Link
            key={label}
            href={href}
            className="group bg-[#0a0a0a] border border-[#1c1c1c] p-6 flex flex-col gap-6 no-underline hover:border-[#ff4500] transition-colors duration-200"
          >
            <div className="flex items-center justify-between">
              <Icon size={18} className="text-[#4a4a4a] group-hover:text-[#ff4500] transition-colors" />
              <RiArrowRightLine size={13} className="text-[#2a2a2a] group-hover:text-[#ff4500] group-hover:translate-x-1 transition-all duration-200" />
            </div>
            <div className="flex flex-col gap-2">
              <span className="text-[#f5f5f5] text-2xl font-black tracking-tight">
                {value}
              </span>
              <span className="text-[#4a4a4a] text-[10px] uppercase tracking-[0.25em]">
                {label}
              </span>
            </div>
          </Link>
        ))}
      </div>

      {/* Membership status */}
      <div className="border border-[#1c1c1c] p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div className="flex flex-col gap-2">
          <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#4a4a4a]">
            Membership Status
          </span>
          <div className="flex items-center gap-3">
            <span
              className={`text-[9px] font-black uppercase tracking-[0.3em] px-3 py-1 border ${
                ACCOUNT_STATS.membershipStatus === "active"
                  ? "text-[#22c55e] border-[#22c55e]"
                  : ACCOUNT_STATS.membershipStatus === "pending"
                  ? "text-[#d4af37] border-[#d4af37]"
                  : "text-red-500 border-red-500"
              }`}
            >
              {ACCOUNT_STATS.membershipStatus}
            </span>
            <span className="text-[#f5f5f5] text-sm font-bold uppercase tracking-[0.15em]">
              {ACCOUNT_STATS.membershipPlan} Plan
            </span>
          </div>
        </div>

        {/* Access code */}
        <div className="flex flex-col gap-2">
          <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#4a4a4a]">
            Your Access Code
          </span>
          <div className="flex items-center gap-3 border border-[#2a2a2a] px-4 py-2">
            <span className="text-[#f5f5f5] text-sm font-black tracking-[0.2em]">
              {ACCOUNT_STATS.accessCode}
            </span>
            <CopyCodeButton code={ACCOUNT_STATS.accessCode} />
          </div>
        </div>
      </div>

      {/* Recent orders */}
      <div className="flex flex-col gap-6">
        <div className="flex items-center justify-between">
          <span className="text-[#f5f5f5] text-sm font-black uppercase tracking-[0.2em]">
            Recent Orders
          </span>
          <Link
            href="/account/orders"
            className="flex items-center gap-2 text-[#ff4500] text-[10px] uppercase tracking-[0.25em] no-underline hover:text-[#f5f5f5] transition-colors"
          >
            View All <RiArrowRightLine size={12} />
          </Link>
        </div>

        <div className="flex flex-col divide-y divide-[#1c1c1c] border border-[#1c1c1c]">
          {recentOrders.map((order) => (
            <div key={order.id} className="flex items-center justify-between gap-4 px-5 py-4">
              <div className="flex flex-col gap-1">
                <span className="text-[#f5f5f5] text-xs font-bold uppercase tracking-[0.15em]">
                  {order.reference}
                </span>
                <span className="text-[#4a4a4a] text-[10px] uppercase tracking-[0.2em]">
                  {order.date} · {order.items.length} {order.items.length === 1 ? "item" : "items"}
                </span>
              </div>
              <div className="flex items-center gap-4">
                <span className="text-[#f5f5f5] text-sm font-bold">
                  ${order.total.toLocaleString()}
                </span>
                <span className={`text-[9px] font-black uppercase tracking-[0.25em] px-2 py-1 border ${ORDER_STATUS_COLORS[order.status]}`}>
                  {ORDER_STATUS_LABELS[order.status]}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}