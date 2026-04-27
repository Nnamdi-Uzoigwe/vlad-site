import {
  RiUserLine,
  RiTimeLine,
  RiShoppingBagLine,
  RiMoneyDollarCircleLine,
  RiShieldCheckLine,
  RiArrowRightLine,
} from "react-icons/ri";
import Link from "next/link";
import {
  ADMIN_STATS,
  ADMIN_USERS,
  ADMIN_ORDERS,
  ADMIN_USER_STATUS_COLORS,
  ADMIN_ORDER_STATUS_COLORS,
} from "@/constants";

export const metadata = { title: "Overview — VLAD Admin" };

const STAT_CARDS = [
  { label: "Total Users", value: ADMIN_STATS.totalUsers.toLocaleString(), icon: RiUserLine, href: "/admin/users" },
  { label: "Active Members", value: ADMIN_STATS.activeMembers.toLocaleString(), icon: RiShieldCheckLine, href: "/admin/users" },
  { label: "Pending Approvals", value: ADMIN_STATS.pendingApprovals.toString(), icon: RiTimeLine, href: "/admin/users", highlight: true },
  { label: "Total Orders", value: ADMIN_STATS.totalOrders.toLocaleString(), icon: RiShoppingBagLine, href: "/admin/orders" },
  { label: "Total Revenue", value: `$${(ADMIN_STATS.totalRevenue / 1000).toFixed(0)}k`, icon: RiMoneyDollarCircleLine, href: "/admin/orders" },
];

export default function AdminDashboardPage() {
  const pendingUsers = ADMIN_USERS.filter((u) => u.status === "pending").slice(0, 4);
  const recentOrders = ADMIN_ORDERS.slice(0, 4);

  return (
    <div className="flex flex-col gap-12">

      {/* Heading */}
      <div>
        <div className="flex items-center gap-3 mb-4">
          <span className="w-6 h-px bg-[#ff4500] block shrink-0" />
          <span className="text-[#ff4500] text-[10px] font-semibold uppercase tracking-[0.4em]">Admin Panel</span>
        </div>
        <h1 className="text-[#f5f5f5] font-black uppercase text-4xl tracking-tight leading-none">
          Overview
        </h1>
      </div>

      {/* Stat cards */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-px bg-[#1c1c1c]">
        {STAT_CARDS.map(({ label, value, icon: Icon, href, highlight }) => (
          <Link
            key={label}
            href={href}
            className={`group flex flex-col gap-5 p-6 no-underline border transition-colors duration-200
              ${highlight
                ? "bg-[#1a0b1f] border-[#ff4500]/40 hover:border-[#ff4500]"
                : "bg-[#0a0a0a] border-[#1c1c1c] hover:border-[#ff4500]"
              }`}
          >
            <div className="flex items-center justify-between">
              <Icon size={16} className={`${highlight ? "text-[#ff4500]" : "text-[#4a4a4a]"} group-hover:text-[#ff4500] transition-colors`} />
              <RiArrowRightLine size={12} className="text-[#2a2a2a] group-hover:text-[#ff4500] group-hover:translate-x-0.5 transition-all duration-200" />
            </div>
            <div className="flex flex-col gap-1">
              <span className={`text-2xl font-black tracking-tight ${highlight ? "text-[#ff4500]" : "text-[#f5f5f5]"}`}>
                {value}
              </span>
              <span className="text-[#4a4a4a] text-[9px] uppercase tracking-[0.25em]">{label}</span>
            </div>
          </Link>
        ))}
      </div>

      {/* Two-column: pending approvals + recent orders */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

        {/* Pending approvals */}
        <div className="flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <span className="text-[#f5f5f5] text-sm font-black uppercase tracking-[0.2em]">Pending Approvals</span>
            <Link href="/admin/users" className="text-[#ff4500] text-[10px] uppercase tracking-[0.25em] no-underline hover:text-[#f5f5f5] transition-colors flex items-center gap-1">
              View All <RiArrowRightLine size={11} />
            </Link>
          </div>

          <div className="flex flex-col border border-[#1c1c1c] divide-y divide-[#1c1c1c]">
            {pendingUsers.length === 0 ? (
              <div className="px-5 py-8 text-center text-[#4a4a4a] text-sm">No pending approvals</div>
            ) : (
              pendingUsers.map((user) => (
                <div key={user.id} className="flex items-center justify-between gap-3 px-5 py-4">
                  <div className="flex flex-col gap-1 min-w-0">
                    <span className="text-[#f5f5f5] text-xs font-bold uppercase tracking-widest truncate">{user.fullName}</span>
                    <span className="text-[#4a4a4a] text-[10px] tracking-wide truncate">{user.email}</span>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <span className="text-[#4a4a4a] text-[9px] uppercase tracking-[0.2em] border border-[#2a2a2a] px-2 py-1">{user.plan}</span>
                    <span className={`text-[9px] font-black uppercase tracking-[0.2em] px-2 py-1 border ${ADMIN_USER_STATUS_COLORS[user.status]}`}>
                      {user.status}
                    </span>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Recent orders */}
        <div className="flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <span className="text-[#f5f5f5] text-sm font-black uppercase tracking-[0.2em]">Recent Orders</span>
            <Link href="/admin/orders" className="text-[#ff4500] text-[10px] uppercase tracking-[0.25em] no-underline hover:text-[#f5f5f5] transition-colors flex items-center gap-1">
              View All <RiArrowRightLine size={11} />
            </Link>
          </div>

          <div className="flex flex-col border border-[#1c1c1c] divide-y divide-[#1c1c1c]">
            {recentOrders.map((order) => (
              <div key={order.id} className="flex items-center justify-between gap-3 px-5 py-4">
                <div className="flex flex-col gap-1 min-w-0">
                  <span className="text-[#f5f5f5] text-xs font-bold uppercase tracking-widest truncate">{order.reference}</span>
                  <span className="text-[#4a4a4a] text-[10px] tracking-wide truncate">{order.userName}</span>
                </div>
                <div className="flex items-center gap-3 shrink-0">
                  <span className="text-[#f5f5f5] text-sm font-bold">${order.total.toLocaleString()}</span>
                  <span className={`text-[9px] font-black uppercase tracking-[0.2em] px-2 py-1 border ${ADMIN_ORDER_STATUS_COLORS[order.status]}`}>
                    {order.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}