import AdminSidebar from "@/components/admin/AdminSidebar";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="bg-[#0a0a0a] min-h-screen">
      {/* Top bar */}
      <header className="fixed top-0 left-0 w-full z-50 bg-[#0a0a0a] border-b border-[#1c1c1c] h-16 flex items-center px-6 justify-between">
        <div className="flex items-baseline gap-2">
          <span className="text-[#ff4500] font-black text-xl tracking-[0.25em] uppercase">VLAD</span>
          <span className="text-[#4a4a4a] text-[10px] tracking-[0.3em] uppercase">Admin</span>
        </div>
        <span className="text-[#4a4a4a] text-[10px] uppercase tracking-[0.25em]">
          Admin Panel
        </span>
      </header>

      <div className="max-w-7xl mx-auto px-6 pt-24 pb-20">
        <div className="flex flex-col lg:flex-row gap-12">
          <AdminSidebar />
          <main className="flex-1 min-w-0">{children}</main>
        </div>
      </div>
    </div>
  );
}