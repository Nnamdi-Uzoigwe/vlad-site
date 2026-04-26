"use client";

import { useState } from "react";
import { RiArrowDownSLine, RiArrowUpSLine } from "react-icons/ri";
import {
  ACCOUNT_ORDERS,
  ORDER_STATUS_COLORS,
  ORDER_STATUS_LABELS,
  Order,
} from "@/constants";

export default function OrdersPage() {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  function toggle(id: string) {
    setExpandedId((prev) => (prev === id ? null : id));
  }

  return (
    <div className="flex flex-col gap-10">

      {/* Heading */}
      <div>
        <div className="flex items-center gap-3 mb-4">
          <span className="w-6 h-px bg-[#ff4500] block shrink-0" />
          <span className="text-[#ff4500] text-[10px] font-semibold uppercase tracking-[0.4em]">
            My Account
          </span>
        </div>
        <h1 className="text-[#f5f5f5] font-black uppercase text-4xl tracking-tight leading-none">
          Order History
        </h1>
        <p className="text-[#4a4a4a] text-sm mt-3 tracking-wide">
          {ACCOUNT_ORDERS.length} orders placed
        </p>
      </div>

      {/* Orders list */}
      <div className="flex flex-col border border-[#1c1c1c] divide-y divide-[#1c1c1c]">

        {/* Table header */}
        <div className="hidden sm:grid grid-cols-[1fr_auto_auto_auto_auto] gap-4 px-5 py-3 bg-[#0f0f0f]">
          {["Reference", "Date", "Items", "Total", "Status"].map((h) => (
            <span key={h} className="text-[9px] font-bold uppercase tracking-[0.3em] text-[#4a4a4a]">
              {h}
            </span>
          ))}
        </div>

        {ACCOUNT_ORDERS.map((order) => (
          <OrderRow
            key={order.id}
            order={order}
            isExpanded={expandedId === order.id}
            onToggle={() => toggle(order.id)}
          />
        ))}
      </div>
    </div>
  );
}

// ── Sub-component ────────────────────────────────────────────────────

function OrderRow({
  order,
  isExpanded,
  onToggle,
}: {
  order: Order;
  isExpanded: boolean;
  onToggle: () => void;
}) {
  return (
    <div className="flex flex-col">
      {/* Row */}
      <button
        onClick={onToggle}
        className="w-full text-left grid grid-cols-[1fr_auto] sm:grid-cols-[1fr_auto_auto_auto_auto] gap-4 items-center px-5 py-4 hover:bg-[#0f0f0f] transition-colors duration-200"
      >
        {/* Reference */}
        <span className="text-[#f5f5f5] text-xs font-bold uppercase tracking-[0.15em]">
          {order.reference}
        </span>

        {/* Date */}
        <span className="hidden sm:block text-[#4a4a4a] text-[10px] uppercase tracking-[0.2em]">
          {order.date}
        </span>

        {/* Items */}
        <span className="hidden sm:block text-[#4a4a4a] text-[10px] uppercase tracking-[0.2em]">
          {order.items.length} {order.items.length === 1 ? "item" : "items"}
        </span>

        {/* Total */}
        <span className="hidden sm:block text-[#f5f5f5] text-sm font-bold">
          ${order.total.toLocaleString()}
        </span>

        {/* Status + toggle */}
        <div className="flex items-center gap-3">
          <span
            className={`text-[9px] font-black uppercase tracking-[0.25em] px-2 py-1 border ${ORDER_STATUS_COLORS[order.status]}`}
          >
            {ORDER_STATUS_LABELS[order.status]}
          </span>
          {isExpanded ? (
            <RiArrowUpSLine size={16} className="text-[#ff4500] shrink-0" />
          ) : (
            <RiArrowDownSLine size={16} className="text-[#4a4a4a] shrink-0" />
          )}
        </div>
      </button>

      {/* Expanded detail */}
      {isExpanded && (
        <div className="bg-[#0f0f0f] border-t border-[#1c1c1c] px-5 py-5 flex flex-col gap-4">
          <span className="text-[9px] font-bold uppercase tracking-[0.3em] text-[#4a4a4a]">
            Order Items
          </span>
          <div className="flex flex-col divide-y divide-[#1c1c1c]">
            {order.items.map((item, i) => (
              <div
                key={i}
                className="flex items-center justify-between gap-4 py-3"
              >
                <div className="flex flex-col gap-1">
                  <span className="text-[#f5f5f5] text-xs font-bold uppercase tracking-widest">
                    {item.name}
                  </span>
                  <span className="text-[#4a4a4a] text-[10px] uppercase tracking-[0.2em]">
                    {item.variant} · Qty {item.quantity}
                  </span>
                </div>
                <span className="text-[#f5f5f5] text-sm font-bold shrink-0">
                  ${(item.price * item.quantity).toLocaleString()}
                </span>
              </div>
            ))}
          </div>

          {/* Order total */}
          <div className="flex items-center justify-between border-t border-[#1c1c1c] pt-4">
            <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#4a4a4a]">
              Order Total
            </span>
            <span className="text-[#ff4500] text-base font-black">
              ${order.total.toLocaleString()}
            </span>
          </div>
        </div>
      )}
    </div>
  );
}