"use client";

import { useState } from "react";
import {
  RiArrowUpLine,
  RiArrowDownLine,
  RiCloseLine,
  RiArrowRightLine,
} from "react-icons/ri";
import { ACCOUNT_STATS, ACCOUNT_TRANSACTIONS } from "@/constants";

const TOP_UP_AMOUNTS = [50, 100, 200, 500];

export default function WalletPage() {
  const [showTopUp, setShowTopUp] = useState(false);
  const [selectedAmount, setSelectedAmount] = useState<number | null>(null);
  const [customAmount, setCustomAmount] = useState("");
  const [processing, setProcessing] = useState(false);

  const finalAmount =
    customAmount !== "" ? parseFloat(customAmount) : selectedAmount;

  async function handleTopUp() {
    if (!finalAmount || finalAmount <= 0) return;
    setProcessing(true);
    // TODO: connect to NestJS wallet top-up endpoint
    await new Promise((r) => setTimeout(r, 1500));
    setProcessing(false);
    setShowTopUp(false);
    setSelectedAmount(null);
    setCustomAmount("");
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
          Wallet
        </h1>
      </div>

      {/* Balance card */}
      <div className="border border-[#1c1c1c] p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-8">
        <div className="flex flex-col gap-3">
          <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#4a4a4a]">
            Available Balance
          </span>
          <div className="flex items-end gap-2">
            <span className="text-[#4a4a4a] text-xl font-bold self-start mt-1">$</span>
            <span
              className="text-[#f5f5f5] font-black leading-none"
              style={{ fontSize: "clamp(2.5rem, 5vw, 4rem)" }}
            >
              {ACCOUNT_STATS.walletBalance.toLocaleString("en-US", {
                minimumFractionDigits: 2,
              })}
            </span>
          </div>
        </div>

        <button
          onClick={() => setShowTopUp(true)}
          className="flex items-center gap-2 bg-[#ff4500] text-[#0a0a0a] text-[11px] font-black uppercase tracking-[0.3em] px-8 py-4 hover:bg-[#cc3700] transition-colors self-start sm:self-auto"
        >
          Top Up <RiArrowRightLine size={13} />
        </button>
      </div>

      {/* Top-up panel */}
      {showTopUp && (
        <div className="border border-[#ff4500] bg-[#1a0b1f] p-6 flex flex-col gap-6">
          <div className="flex items-center justify-between">
            <span className="text-[#f5f5f5] text-[11px] font-black uppercase tracking-[0.3em]">
              Add Funds
            </span>
            <button
              onClick={() => setShowTopUp(false)}
              className="text-[#4a4a4a] hover:text-[#f5f5f5] transition-colors"
            >
              <RiCloseLine size={18} />
            </button>
          </div>

          {/* Preset amounts */}
          <div className="flex flex-wrap gap-2">
            {TOP_UP_AMOUNTS.map((amt) => (
              <button
                key={amt}
                onClick={() => {
                  setSelectedAmount(amt);
                  setCustomAmount("");
                }}
                className={`
                  px-5 py-2 text-[11px] font-bold uppercase tracking-[0.2em]
                  border transition-colors duration-200
                  ${
                    selectedAmount === amt && customAmount === ""
                      ? "border-[#ff4500] text-[#ff4500] bg-[#ff4500]/5"
                      : "border-[#2a2a2a] text-[#4a4a4a] hover:border-[#4a4a4a] hover:text-[#f5f5f5]"
                  }
                `}
              >
                ${amt}
              </button>
            ))}
          </div>

          {/* Custom input */}
          <div className="flex flex-col gap-2">
            <label className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#4a4a4a]">
              Custom Amount
            </label>
            <div className="flex items-center border border-[#2a2a2a] focus-within:border-[#ff4500] transition-colors">
              <span className="px-4 text-[#4a4a4a] text-sm font-bold">$</span>
              <input
                type="number"
                min="1"
                placeholder="Enter amount"
                value={customAmount}
                onChange={(e) => {
                  setCustomAmount(e.target.value);
                  setSelectedAmount(null);
                }}
                className="flex-1 bg-transparent px-2 py-3 text-[#f5f5f5] text-sm outline-none placeholder:text-[#4a4a4a]"
              />
            </div>
          </div>

          <button
            onClick={handleTopUp}
            disabled={!finalAmount || finalAmount <= 0 || processing}
            className="flex items-center justify-center gap-2 bg-[#ff4500] text-[#0a0a0a] text-[11px] font-black uppercase tracking-[0.3em] py-4 hover:bg-[#cc3700] transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
          >
            {processing ? (
              <>
                <span className="w-3 h-3 border border-current border-t-transparent rounded-full animate-spin" />
                Processing...
              </>
            ) : (
              <>
                Confirm Top Up{finalAmount ? ` — $${finalAmount}` : ""}
                <RiArrowRightLine size={13} />
              </>
            )}
          </button>
        </div>
      )}

      {/* Transaction history */}
      <div className="flex flex-col gap-6">
        <span className="text-[#f5f5f5] text-sm font-black uppercase tracking-[0.2em]">
          Transaction History
        </span>

        <div className="flex flex-col border border-[#1c1c1c] divide-y divide-[#1c1c1c]">
          {/* Table header */}
          <div className="hidden sm:grid grid-cols-[1fr_auto_auto_auto] gap-4 px-5 py-3 bg-[#0f0f0f]">
            {["Description", "Date", "Amount", "Balance"].map((h) => (
              <span key={h} className="text-[9px] font-bold uppercase tracking-[0.3em] text-[#4a4a4a]">
                {h}
              </span>
            ))}
          </div>

          {ACCOUNT_TRANSACTIONS.map((txn) => (
            <div
              key={txn.id}
              className="grid grid-cols-[1fr_auto] sm:grid-cols-[1fr_auto_auto_auto] gap-4 items-center px-5 py-4"
            >
              {/* Description */}
              <div className="flex items-center gap-3">
                <div
                  className={`w-7 h-7 flex items-center justify-center border shrink-0 ${
                    txn.type === "credit"
                      ? "border-[#22c55e] text-[#22c55e]"
                      : "border-red-500 text-red-500"
                  }`}
                >
                  {txn.type === "credit" ? (
                    <RiArrowUpLine size={13} />
                  ) : (
                    <RiArrowDownLine size={13} />
                  )}
                </div>
                <span className="text-[#f5f5f5] text-xs font-bold uppercase tracking-widest">
                  {txn.description}
                </span>
              </div>

              {/* Date */}
              <span className="hidden sm:block text-[#4a4a4a] text-[10px] uppercase tracking-[0.2em]">
                {txn.date}
              </span>

              {/* Amount */}
              <span
                className={`text-sm font-black ${
                  txn.type === "credit" ? "text-[#22c55e]" : "text-red-500"
                }`}
              >
                {txn.type === "credit" ? "+" : "−"}${txn.amount.toLocaleString()}
              </span>

              {/* Balance */}
              <span className="hidden sm:block text-[#4a4a4a] text-[10px] font-bold">
                ${txn.balance.toLocaleString()}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}