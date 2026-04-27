"use client";

import { useState } from "react";
import {
  RiCheckLine,
  RiCloseLine,
  RiEyeLine,
} from "react-icons/ri";
import {
  ADMIN_USERS,
  AdminUser,
  AdminUserStatus,
  ADMIN_USER_STATUS_COLORS,
} from "@/constants";

const STATUS_TABS: { label: string; value: AdminUserStatus | "all" }[] = [
  { label: "All", value: "all" },
  { label: "Pending", value: "pending" },
  { label: "Approved", value: "approved" },
  { label: "Rejected", value: "rejected" },
];

export default function AdminUsersPage() {
  const [users, setUsers] = useState<AdminUser[]>(ADMIN_USERS);
  const [activeTab, setActiveTab] = useState<AdminUserStatus | "all">("all");
  const [selectedUser, setSelectedUser] = useState<AdminUser | null>(null);

  const filtered = activeTab === "all" ? users : users.filter((u) => u.status === activeTab);

  function updateStatus(id: string, status: AdminUserStatus) {
    setUsers((prev) =>
      prev.map((u) =>
        u.id === id
          ? {
              ...u,
              status,
              accessCode: status === "approved" ? `VLAD-${Math.random().toString(36).substring(2, 6).toUpperCase()}-${Math.random().toString(36).substring(2, 6).toUpperCase()}` : u.accessCode,
              approvedAt: status === "approved" ? "Just now" : u.approvedAt,
            }
          : u
      )
    );
    if (selectedUser?.id === id) setSelectedUser(null);
  }

  return (
    <div className="flex flex-col gap-10">

      {/* Heading */}
      <div>
        <div className="flex items-center gap-3 mb-4">
          <span className="w-6 h-px bg-[#ff4500] block shrink-0" />
          <span className="text-[#ff4500] text-[10px] font-semibold uppercase tracking-[0.4em]">Admin Panel</span>
        </div>
        <h1 className="text-[#f5f5f5] font-black uppercase text-4xl tracking-tight leading-none">Users</h1>
        <p className="text-[#4a4a4a] text-sm mt-3">{users.filter((u) => u.status === "pending").length} pending approvals</p>
      </div>

      {/* Status tabs */}
      <div className="flex gap-2 flex-wrap">
        {STATUS_TABS.map((tab) => (
          <button
            key={tab.value}
            onClick={() => setActiveTab(tab.value)}
            className={`text-[10px] font-bold uppercase tracking-[0.25em] px-4 py-2 border transition-colors duration-200
              ${activeTab === tab.value
                ? "border-[#ff4500] text-[#ff4500] bg-[#ff4500]/5"
                : "border-[#2a2a2a] text-[#4a4a4a] hover:border-[#4a4a4a] hover:text-[#f5f5f5]"
              }`}
          >
            {tab.label}
            {tab.value !== "all" && (
              <span className="ml-2 text-[8px]">
                ({users.filter((u) => u.status === tab.value).length})
              </span>
            )}
          </button>
        ))}
      </div>

      {/* Table */}
      <div className="flex flex-col border border-[#1c1c1c] divide-y divide-[#1c1c1c]">
        {/* Header */}
        <div className="hidden md:grid grid-cols-[1fr_auto_auto_auto_auto] gap-4 px-5 py-3 bg-[#0f0f0f]">
          {["Name / Email", "Plan", "Applied", "Status", "Actions"].map((h) => (
            <span key={h} className="text-[9px] font-bold uppercase tracking-[0.3em] text-[#4a4a4a]">{h}</span>
          ))}
        </div>

        {filtered.length === 0 ? (
          <div className="px-5 py-12 text-center text-[#4a4a4a] text-sm">No users in this category</div>
        ) : (
          filtered.map((user) => (
            <UserRow
              key={user.id}
              user={user}
              onApprove={() => updateStatus(user.id, "approved")}
              onReject={() => updateStatus(user.id, "rejected")}
              onView={() => setSelectedUser(user)}
            />
          ))
        )}
      </div>

      {/* User detail modal */}
      {selectedUser && (
        <UserDetailModal
          user={selectedUser}
          onClose={() => setSelectedUser(null)}
          onApprove={() => updateStatus(selectedUser.id, "approved")}
          onReject={() => updateStatus(selectedUser.id, "rejected")}
        />
      )}
    </div>
  );
}

// ── UserRow ──────────────────────────────────────────────────────────
function UserRow({ user, onApprove, onReject, onView }: {
  user: AdminUser;
  onApprove: () => void;
  onReject: () => void;
  onView: () => void;
}) {
  return (
    <div className="grid grid-cols-[1fr_auto] md:grid-cols-[1fr_auto_auto_auto_auto] gap-4 items-center px-5 py-4 hover:bg-[#0f0f0f] transition-colors">
      {/* Name + email */}
      <div className="flex flex-col gap-1 min-w-0">
        <span className="text-[#f5f5f5] text-xs font-bold uppercase tracking-widest truncate">{user.fullName}</span>
        <span className="text-[#4a4a4a] text-[10px] truncate">{user.email}</span>
      </div>
      {/* Plan */}
      <span className="hidden md:block text-[#4a4a4a] text-[10px] uppercase tracking-[0.2em] border border-[#2a2a2a] px-2 py-1 text-center">{user.plan}</span>
      {/* Applied */}
      <span className="hidden md:block text-[#4a4a4a] text-[10px] uppercase tracking-[0.15em]">{user.appliedAt}</span>
      {/* Status */}
      <span className={`hidden md:block text-[9px] font-black uppercase tracking-[0.2em] px-2 py-1 border text-center ${ADMIN_USER_STATUS_COLORS[user.status]}`}>
        {user.status}
      </span>
      {/* Actions */}
      <div className="flex items-center gap-2">
        <button onClick={onView} className="w-8 h-8 flex items-center justify-center border border-[#2a2a2a] text-[#4a4a4a] hover:border-[#ff4500] hover:text-[#ff4500] transition-colors" title="View details">
          <RiEyeLine size={13} />
        </button>
        {user.status === "pending" && (
          <>
            <button onClick={onApprove} className="w-8 h-8 flex items-center justify-center border border-[#2a2a2a] text-[#4a4a4a] hover:border-[#22c55e] hover:text-[#22c55e] transition-colors" title="Approve">
              <RiCheckLine size={13} />
            </button>
            <button onClick={onReject} className="w-8 h-8 flex items-center justify-center border border-[#2a2a2a] text-[#4a4a4a] hover:border-red-500 hover:text-red-500 transition-colors" title="Reject">
              <RiCloseLine size={13} />
            </button>
          </>
        )}
      </div>
    </div>
  );
}

// ── UserDetailModal ──────────────────────────────────────────────────
function UserDetailModal({ user, onClose, onApprove, onReject }: {
  user: AdminUser;
  onClose: () => void;
  onApprove: () => void;
  onReject: () => void;
}) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center px-6" style={{ backgroundColor: "rgba(0,0,0,0.8)" }}>
      <div className="bg-[#0f0f0f] border border-[#1c1c1c] w-full max-w-lg flex flex-col">
        {/* Modal header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#1c1c1c]">
          <span className="text-[#f5f5f5] text-xs font-black uppercase tracking-[0.2em]">User Detail</span>
          <button onClick={onClose} className="text-[#4a4a4a] hover:text-[#f5f5f5] transition-colors">
            <RiCloseLine size={18} />
          </button>
        </div>

        {/* Content */}
        <div className="flex flex-col gap-5 px-6 py-6">
          {[
            { label: "Full Name", value: user.fullName },
            { label: "Email", value: user.email },
            { label: "Phone", value: user.phone },
            { label: "Plan", value: user.plan },
            { label: "Applied", value: user.appliedAt },
            { label: "Referral Code", value: user.referralCode ?? "None" },
            { label: "Status", value: user.status },
            ...(user.accessCode ? [{ label: "Access Code", value: user.accessCode }] : []),
            ...(user.status === "approved" ? [
              { label: "Total Orders", value: user.totalOrders.toString() },
              { label: "Total Spent", value: `$${user.totalSpent.toLocaleString()}` },
            ] : []),
          ].map(({ label, value }) => (
            <div key={label} className="flex items-center justify-between gap-4 border-b border-[#1c1c1c] pb-4 last:border-0 last:pb-0">
              <span className="text-[#4a4a4a] text-[10px] uppercase tracking-[0.25em] shrink-0">{label}</span>
              <span className="text-[#f5f5f5] text-xs font-bold text-right">{value}</span>
            </div>
          ))}
        </div>

        {/* Modal footer actions */}
        {user.status === "pending" && (
          <div className="flex gap-2 px-6 pb-6">
            <button
              onClick={() => { onApprove(); onClose(); }}
              className="flex-1 flex items-center justify-center gap-2 bg-[#22c55e]/10 border border-[#22c55e] text-[#22c55e] text-[10px] font-black uppercase tracking-[0.25em] py-3 hover:bg-[#22c55e]/20 transition-colors"
            >
              <RiCheckLine size={13} /> Approve
            </button>
            <button
              onClick={() => { onReject(); onClose(); }}
              className="flex-1 flex items-center justify-center gap-2 bg-red-500/10 border border-red-500 text-red-500 text-[10px] font-black uppercase tracking-[0.25em] py-3 hover:bg-red-500/20 transition-colors"
            >
              <RiCloseLine size={13} /> Reject
            </button>
          </div>
        )}
      </div>
    </div>
  );
}