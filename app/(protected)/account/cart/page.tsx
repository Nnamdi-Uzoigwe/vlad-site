"use client";

import { useState } from "react";
import Link from "next/link";
import { RiDeleteBinLine, RiArrowRightLine, RiShoppingBagLine } from "react-icons/ri";
import { ACCOUNT_CART_ITEMS, CartItem } from "@/constants";

export default function CartPage() {
  const [items, setItems] = useState<CartItem[]>(ACCOUNT_CART_ITEMS);
  const [checkingOut, setCheckingOut] = useState(false);

  function removeItem(productId: string, variant: string) {
    setItems((prev) =>
      prev.filter((i) => !(i.productId === productId && i.variant === variant))
    );
  }

  function updateQty(productId: string, variant: string, qty: number) {
    if (qty < 1) return;
    setItems((prev) =>
      prev.map((i) =>
        i.productId === productId && i.variant === variant
          ? { ...i, quantity: qty }
          : i
      )
    );
  }

  const subtotal = items.reduce((sum, i) => sum + i.price * i.quantity, 0);
  const shipping = items.length > 0 ? 15 : 0;
  const total = subtotal + shipping;

  async function handleCheckout() {
    setCheckingOut(true);
    // TODO: connect to NestJS checkout endpoint
    await new Promise((r) => setTimeout(r, 1500));
    setCheckingOut(false);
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
          Cart
        </h1>
        <p className="text-[#4a4a4a] text-sm mt-3 tracking-wide">
          {items.length} {items.length === 1 ? "item" : "items"}
        </p>
      </div>

      {items.length === 0 ? (
        /* Empty state */
        <div className="flex flex-col items-center justify-center py-32 gap-6 border border-[#1c1c1c]">
          <RiShoppingBagLine size={32} className="text-[#2a2a2a]" />
          <div className="flex flex-col items-center gap-2 text-center">
            <p className="text-[#f5f5f5] text-sm font-bold uppercase tracking-[0.2em]">
              Your cart is empty
            </p>
            <p className="text-[#4a4a4a] text-sm">
              Browse the catalogue and add something.
            </p>
          </div>
          <Link
            href="/products"
            className="flex items-center gap-2 bg-[#ff4500] text-[#0a0a0a] text-[11px] font-black uppercase tracking-[0.3em] px-6 py-3 no-underline hover:bg-[#cc3700] transition-colors"
          >
            Browse Products <RiArrowRightLine size={13} />
          </Link>
        </div>
      ) : (
        <div className="flex flex-col lg:flex-row gap-8 items-start">

          {/* Cart items */}
          <div className="flex-1 flex flex-col border border-[#1c1c1c] divide-y divide-[#1c1c1c]">
            {items.map((item) => (
              <div
                key={`${item.productId}-${item.variant}`}
                className="flex items-center gap-5 px-5 py-5"
              >
                {/* Image placeholder */}
                <div className="w-16 h-16 bg-[#111111] border border-[#1c1c1c] flex items-center justify-center shrink-0">
                  <div className="w-6 h-6 border border-[#2a2a2a]" />
                </div>

                {/* Info */}
                <div className="flex flex-col gap-1 flex-1 min-w-0">
                  <span className="text-[#f5f5f5] text-xs font-bold uppercase tracking-[0.15em] truncate">
                    {item.name}
                  </span>
                  <span className="text-[#4a4a4a] text-[10px] uppercase tracking-[0.2em]">
                    {item.category} · {item.variant}
                  </span>
                  <span className="text-[#ff4500] text-xs font-bold mt-1">
                    ${item.price.toLocaleString()}
                  </span>
                </div>

                {/* Qty controls */}
                <div className="flex items-center border border-[#2a2a2a]">
                  <button
                    onClick={() => updateQty(item.productId, item.variant, item.quantity - 1)}
                    className="w-8 h-8 flex items-center justify-center text-[#4a4a4a] hover:text-[#f5f5f5] hover:bg-[#1c1c1c] transition-colors text-sm font-bold"
                  >
                    −
                  </button>
                  <span className="w-8 h-8 flex items-center justify-center text-[#f5f5f5] text-xs font-bold border-x border-[#2a2a2a]">
                    {item.quantity}
                  </span>
                  <button
                    onClick={() => updateQty(item.productId, item.variant, item.quantity + 1)}
                    className="w-8 h-8 flex items-center justify-center text-[#4a4a4a] hover:text-[#f5f5f5] hover:bg-[#1c1c1c] transition-colors text-sm font-bold"
                  >
                    +
                  </button>
                </div>

                {/* Line total */}
                <span className="text-[#f5f5f5] text-sm font-bold w-16 text-right shrink-0">
                  ${(item.price * item.quantity).toLocaleString()}
                </span>

                {/* Remove */}
                <button
                  onClick={() => removeItem(item.productId, item.variant)}
                  className="text-[#4a4a4a] hover:text-red-500 transition-colors shrink-0"
                  aria-label="Remove item"
                >
                  <RiDeleteBinLine size={15} />
                </button>
              </div>
            ))}
          </div>

          {/* Order summary */}
          <div className="w-full lg:w-72 shrink-0 flex flex-col border border-[#1c1c1c]">
            <div className="px-5 py-4 border-b border-[#1c1c1c]">
              <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#f5f5f5]">
                Order Summary
              </span>
            </div>

            <div className="flex flex-col gap-3 px-5 py-5">
              <div className="flex items-center justify-between">
                <span className="text-[#4a4a4a] text-[11px] uppercase tracking-[0.2em]">Subtotal</span>
                <span className="text-[#f5f5f5] text-sm font-bold">${subtotal.toLocaleString()}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[#4a4a4a] text-[11px] uppercase tracking-[0.2em]">Shipping</span>
                <span className="text-[#f5f5f5] text-sm font-bold">${shipping}</span>
              </div>
              <div className="flex items-center justify-between border-t border-[#1c1c1c] pt-3 mt-1">
                <span className="text-[#f5f5f5] text-[11px] font-black uppercase tracking-[0.2em]">Total</span>
                <span className="text-[#ff4500] text-lg font-black">${total.toLocaleString()}</span>
              </div>
            </div>

            <div className="px-5 pb-5">
              <button
                onClick={handleCheckout}
                disabled={checkingOut}
                className="w-full flex items-center justify-center gap-2 bg-[#ff4500] text-[#0a0a0a] text-[11px] font-black uppercase tracking-[0.3em] py-4 hover:bg-[#cc3700] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {checkingOut ? (
                  <>
                    <span className="w-3 h-3 border border-current border-t-transparent rounded-full animate-spin" />
                    Processing...
                  </>
                ) : (
                  <>Proceed to Checkout <RiArrowRightLine size={13} /></>
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}