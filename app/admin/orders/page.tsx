"use client";

import { useState } from "react";
import { RiEyeLine, RiCloseLine } from "react-icons/ri";
import {
  ADMIN_ORDERS,
  AdminOrder,
  AdminOrderStatus,
  ADMIN_ORDER_STATUS_COLORS,
} from "@/constants";

const ALL_STATUSES: AdminOrderStatus[] = ["pending", "processing", "shipped", "delivered", "cancelled"];

export default function AdminOrdersPage() {
  const [orders, setOrders] = useState<AdminOrder[]>(ADMIN_ORDERS);
  const [selectedOrder, setSelectedOrder] = useState<AdminOrder | null>(null);

  function updateStatus(id: string, status: AdminOrderStatus) {
    setOrders((prev) =>
      prev.map((o) => (o.id === id ? { ...o, status } : o))
    );
    setSelectedOrder((prev) => (prev?.id === id ? { ...prev, status } : prev));
  }

  return (
    <div className="flex flex-col gap-10">

      {/* Heading */}
      <div>
        <div className="flex items-center gap-3 mb-4">
          <span className="w-6 h-px bg-[#ff4500] block shrink-0" />
          <span className="text-[#ff4500] text-[10px] font-semibold uppercase tracking-[0.4em]">Admin Panel</span>
        </div>
        <h1 className="text-[#f5f5f5] font-black uppercase text-4xl tracking-tight leading-none">Orders</h1>
        <p className="text-[#4a4a4a] text-sm mt-3">{orders.length} total orders</p>
      </div>

      {/* Table */}
      <div className="flex flex-col border border-[#1c1c1c] divide-y divide-[#1c1c1c]">
        {/* Header */}
        <div className="hidden md:grid grid-cols-[1fr_auto_auto_auto_auto_auto] gap-4 px-5 py-3 bg-[#0f0f0f]">
          {["Reference", "Customer", "Date", "Items", "Total", "Status / Action"].map((h) => (
            <span key={h} className="text-[9px] font-bold uppercase tracking-[0.3em] text-[#4a4a4a]">{h}</span>
          ))}
        </div>

        {orders.map((order) => (
          <div
            key={order.id}
            className="grid grid-cols-[1fr_auto] md:grid-cols-[1fr_auto_auto_auto_auto_auto] gap-4 items-center px-5 py-4 hover:bg-[#0f0f0f] transition-colors"
          >
            {/* Reference */}
            <div className="flex flex-col gap-1 min-w-0">
              <span className="text-[#f5f5f5] text-xs font-bold uppercase tracking-widest truncate">{order.reference}</span>
              <span className="text-[#4a4a4a] text-[10px] truncate md:hidden">{order.userName}</span>
            </div>
            {/* Customer */}
            <span className="hidden md:block text-[#4a4a4a] text-[10px] uppercase tracking-widest truncate max-w-30">{order.userName}</span>
            {/* Date */}
            <span className="hidden md:block text-[#4a4a4a] text-[10px] uppercase tracking-[0.15em]">{order.date}</span>
            {/* Items */}
            <span className="hidden md:block text-[#4a4a4a] text-[10px] uppercase tracking-[0.2em]">{order.items.length}</span>
            {/* Total */}
            <span className="hidden md:block text-[#f5f5f5] text-sm font-bold">${order.total.toLocaleString()}</span>
            {/* Status + view */}
            <div className="flex items-center gap-2">
              <span className={`text-[9px] font-black uppercase tracking-[0.2em] px-2 py-1 border ${ADMIN_ORDER_STATUS_COLORS[order.status]}`}>
                {order.status}
              </span>
              <button
                onClick={() => setSelectedOrder(order)}
                className="w-8 h-8 flex items-center justify-center border border-[#2a2a2a] text-[#4a4a4a] hover:border-[#ff4500] hover:text-[#ff4500] transition-colors"
                title="View detail"
              >
                <RiEyeLine size={13} />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Order detail modal */}
      {selectedOrder && (
        <div className="fixed inset-0 z-50 flex items-center justify-center px-6" style={{ backgroundColor: "rgba(0,0,0,0.8)" }}>
          <div className="bg-[#0f0f0f] border border-[#1c1c1c] w-full max-w-lg flex flex-col">
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-[#1c1c1c]">
              <span className="text-[#f5f5f5] text-xs font-black uppercase tracking-[0.2em]">{selectedOrder.reference}</span>
              <button onClick={() => setSelectedOrder(null)} className="text-[#4a4a4a] hover:text-[#f5f5f5] transition-colors">
                <RiCloseLine size={18} />
              </button>
            </div>

            {/* Meta */}
            <div className="flex flex-col gap-0 divide-y divide-[#1c1c1c] px-6 py-4">
              {[
                { label: "Customer", value: selectedOrder.userName },
                { label: "Email", value: selectedOrder.userEmail },
                { label: "Date", value: selectedOrder.date },
                { label: "Total", value: `$${selectedOrder.total.toLocaleString()}` },
              ].map(({ label, value }) => (
                <div key={label} className="flex items-center justify-between py-3">
                  <span className="text-[#4a4a4a] text-[10px] uppercase tracking-[0.25em]">{label}</span>
                  <span className="text-[#f5f5f5] text-xs font-bold">{value}</span>
                </div>
              ))}
            </div>

            {/* Items */}
            <div className="px-6 pb-4 flex flex-col gap-3">
              <span className="text-[9px] font-bold uppercase tracking-[0.3em] text-[#4a4a4a]">Items</span>
              <div className="flex flex-col divide-y divide-[#1c1c1c] border border-[#1c1c1c]">
                {selectedOrder.items.map((item, i) => (
                  <div key={i} className="flex items-center justify-between gap-4 px-4 py-3">
                    <div className="flex flex-col gap-0.5">
                      <span className="text-[#f5f5f5] text-xs font-bold uppercase tracking-widest">{item.name}</span>
                      <span className="text-[#4a4a4a] text-[10px] uppercase tracking-[0.15em]">{item.variant} · Qty {item.qty}</span>
                    </div>
                    <span className="text-[#f5f5f5] text-xs font-bold">${(item.price * item.qty).toLocaleString()}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Status update */}
            <div className="px-6 pb-6 flex flex-col gap-3">
              <span className="text-[9px] font-bold uppercase tracking-[0.3em] text-[#4a4a4a]">Update Status</span>
              <div className="flex flex-wrap gap-2">
                {ALL_STATUSES.map((s) => (
                  <button
                    key={s}
                    onClick={() => updateStatus(selectedOrder.id, s)}
                    className={`text-[9px] font-black uppercase tracking-[0.2em] px-3 py-2 border transition-colors duration-200
                      ${selectedOrder.status === s
                        ? ADMIN_ORDER_STATUS_COLORS[s]
                        : "border-[#2a2a2a] text-[#4a4a4a] hover:border-[#4a4a4a] hover:text-[#f5f5f5]"
                      }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}