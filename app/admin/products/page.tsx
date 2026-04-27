"use client";

import { useState } from "react";
import {
  RiAddLine,
  RiEditLine,
  RiDeleteBinLine,
  RiEyeLine,
  RiEyeOffLine,
  RiCloseLine,
  RiSaveLine,
} from "react-icons/ri";
import { ADMIN_PRODUCTS, AdminProduct } from "@/constants";

const EMPTY_FORM = { name: "", category: "Apparel", price: "", tag: "", inStock: true, visible: true };

export default function AdminProductsPage() {
  const [products, setProducts] = useState<AdminProduct[]>(ADMIN_PRODUCTS);
  const [showForm, setShowForm] = useState(false);
  const [editingProduct, setEditingProduct] = useState<AdminProduct | null>(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [deleteConfirmId, setDeleteConfirmId] = useState<string | null>(null);

  function openAdd() {
    setEditingProduct(null);
    setForm(EMPTY_FORM);
    setShowForm(true);
  }

  function openEdit(product: AdminProduct) {
    setEditingProduct(product);
    setForm({ name: product.name, category: product.category, price: product.price.toString(), tag: product.tag, inStock: product.inStock, visible: product.visible });
    setShowForm(true);
  }

  function saveProduct() {
    if (!form.name || !form.price) return;
    if (editingProduct) {
      setProducts((prev) => prev.map((p) => p.id === editingProduct.id
        ? { ...p, ...form, price: parseFloat(form.price) }
        : p
      ));
    } else {
      const newProduct: AdminProduct = {
        id: `p${Date.now()}`,
        name: form.name,
        category: form.category,
        price: parseFloat(form.price),
        tag: form.tag,
        inStock: form.inStock,
        visible: form.visible,
        createdAt: new Date().toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" }),
      };
      setProducts((prev) => [newProduct, ...prev]);
    }
    setShowForm(false);
  }

  function toggleVisibility(id: string) {
    setProducts((prev) => prev.map((p) => p.id === id ? { ...p, visible: !p.visible } : p));
  }

  function deleteProduct(id: string) {
    setProducts((prev) => prev.filter((p) => p.id !== id));
    setDeleteConfirmId(null);
  }

  return (
    <div className="flex flex-col gap-10">

      {/* Heading */}
      <div className="flex items-start justify-between gap-4">
        <div>
          <div className="flex items-center gap-3 mb-4">
            <span className="w-6 h-px bg-[#ff4500] block shrink-0" />
            <span className="text-[#ff4500] text-[10px] font-semibold uppercase tracking-[0.4em]">Admin Panel</span>
          </div>
          <h1 className="text-[#f5f5f5] font-black uppercase text-4xl tracking-tight leading-none">Products</h1>
          <p className="text-[#4a4a4a] text-sm mt-3">{products.length} products</p>
        </div>
        <button
          onClick={openAdd}
          className="flex items-center gap-2 bg-[#ff4500] text-[#0a0a0a] text-[10px] font-black uppercase tracking-[0.25em] px-5 py-3 hover:bg-[#cc3700] transition-colors shrink-0"
        >
          <RiAddLine size={14} /> Add Product
        </button>
      </div>

      {/* Table */}
      <div className="flex flex-col border border-[#1c1c1c] divide-y divide-[#1c1c1c]">
        <div className="hidden md:grid grid-cols-[1fr_auto_auto_auto_auto_auto_auto] gap-4 px-5 py-3 bg-[#0f0f0f]">
          {["Name", "Category", "Price", "Tag", "Stock", "Visible", "Actions"].map((h) => (
            <span key={h} className="text-[9px] font-bold uppercase tracking-[0.3em] text-[#4a4a4a]">{h}</span>
          ))}
        </div>

        {products.map((product) => (
          <div key={product.id} className="grid grid-cols-[1fr_auto] md:grid-cols-[1fr_auto_auto_auto_auto_auto_auto] gap-4 items-center px-5 py-4 hover:bg-[#0f0f0f] transition-colors">
            {/* Name */}
            <div className="flex flex-col gap-0.5 min-w-0">
              <span className="text-[#f5f5f5] text-xs font-bold uppercase tracking-widest truncate">{product.name}</span>
              <span className="text-[#4a4a4a] text-[10px]">{product.createdAt}</span>
            </div>
            {/* Category */}
            <span className="hidden md:block text-[#4a4a4a] text-[10px] uppercase tracking-[0.15em]">{product.category}</span>
            {/* Price */}
            <span className="hidden md:block text-[#f5f5f5] text-xs font-bold">${product.price}</span>
            {/* Tag */}
            <span className="hidden md:block text-[#4a4a4a] text-[9px] uppercase tracking-[0.2em] border border-[#2a2a2a] px-2 py-1">{product.tag}</span>
            {/* Stock */}
            <span className={`hidden md:block text-[9px] font-black uppercase tracking-[0.2em] px-2 py-1 border ${product.inStock ? "text-[#22c55e] border-[#22c55e]" : "text-red-500 border-red-500"}`}>
              {product.inStock ? "In Stock" : "Out"}
            </span>
            {/* Visible toggle */}
            <button
              onClick={() => toggleVisibility(product.id)}
              className={`hidden md:flex w-8 h-8 items-center justify-center border transition-colors
                ${product.visible ? "border-[#22c55e] text-[#22c55e] hover:border-[#4a4a4a] hover:text-[#4a4a4a]" : "border-[#2a2a2a] text-[#4a4a4a] hover:border-[#22c55e] hover:text-[#22c55e]"}`}
              title={product.visible ? "Hide from catalogue" : "Show in catalogue"}
            >
              {product.visible ? <RiEyeLine size={13} /> : <RiEyeOffLine size={13} />}
            </button>
            {/* Actions */}
            <div className="flex items-center gap-2">
              <button onClick={() => openEdit(product)} className="w-8 h-8 flex items-center justify-center border border-[#2a2a2a] text-[#4a4a4a] hover:border-[#ff4500] hover:text-[#ff4500] transition-colors" title="Edit">
                <RiEditLine size={13} />
              </button>
              <button onClick={() => setDeleteConfirmId(product.id)} className="w-8 h-8 flex items-center justify-center border border-[#2a2a2a] text-[#4a4a4a] hover:border-red-500 hover:text-red-500 transition-colors" title="Delete">
                <RiDeleteBinLine size={13} />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Delete confirm */}
      {deleteConfirmId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center px-6" style={{ backgroundColor: "rgba(0,0,0,0.8)" }}>
          <div className="bg-[#0f0f0f] border border-[#1c1c1c] w-full max-w-sm p-8 flex flex-col gap-6">
            <h3 className="text-[#f5f5f5] text-sm font-black uppercase tracking-[0.2em]">Delete Product?</h3>
            <p className="text-[#4a4a4a] text-sm leading-relaxed">This action cannot be undone. The product will be permanently removed from the catalogue.</p>
            <div className="flex gap-3">
              <button onClick={() => deleteProduct(deleteConfirmId)} className="flex-1 py-3 bg-red-500/10 border border-red-500 text-red-500 text-[10px] font-black uppercase tracking-[0.25em] hover:bg-red-500/20 transition-colors">Delete</button>
              <button onClick={() => setDeleteConfirmId(null)} className="flex-1 py-3 border border-[#2a2a2a] text-[#4a4a4a] text-[10px] font-black uppercase tracking-[0.25em] hover:border-[#4a4a4a] hover:text-[#f5f5f5] transition-colors">Cancel</button>
            </div>
          </div>
        </div>
      )}

      {/* Add/Edit form modal */}
      {showForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center px-6" style={{ backgroundColor: "rgba(0,0,0,0.8)" }}>
          <div className="bg-[#0f0f0f] border border-[#1c1c1c] w-full max-w-lg flex flex-col">
            <div className="flex items-center justify-between px-6 py-4 border-b border-[#1c1c1c]">
              <span className="text-[#f5f5f5] text-xs font-black uppercase tracking-[0.2em]">
                {editingProduct ? "Edit Product" : "Add Product"}
              </span>
              <button onClick={() => setShowForm(false)} className="text-[#4a4a4a] hover:text-[#f5f5f5] transition-colors"><RiCloseLine size={18} /></button>
            </div>
            <div className="flex flex-col gap-5 px-6 py-6">
              {[
                { label: "Product Name", key: "name", type: "text", placeholder: "e.g. Obsidian Jacket" },
                { label: "Price (USD)", key: "price", type: "number", placeholder: "e.g. 279" },
                { label: "Tag", key: "tag", type: "text", placeholder: "e.g. New Arrival" },
              ].map(({ label, key, type, placeholder }) => (
                <div key={key} className="flex flex-col gap-2">
                  <label className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#f5f5f5]">{label}</label>
                  <input
                    type={type}
                    placeholder={placeholder}
                    value={(form as Record<string, unknown>)[key] as string}
                    onChange={(e) => setForm((prev) => ({ ...prev, [key]: e.target.value }))}
                    className="w-full bg-[#111] border border-[#2a2a2a] px-4 py-3 text-sm text-[#f5f5f5] placeholder:text-[#4a4a4a] outline-none focus:border-[#ff4500] transition-colors"
                  />
                </div>
              ))}

              {/* Category select */}
              <div className="flex flex-col gap-2">
                <label className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#f5f5f5]">Category</label>
                <select
                  value={form.category}
                  onChange={(e) => setForm((prev) => ({ ...prev, category: e.target.value }))}
                  className="w-full bg-[#111] border border-[#2a2a2a] px-4 py-3 text-sm text-[#f5f5f5] outline-none focus:border-[#ff4500] transition-colors"
                >
                  {["Apparel", "Accessories", "Footwear", "Lifestyle"].map((c) => (
                    <option key={c} value={c} className="bg-[#1c1c1c]">{c}</option>
                  ))}
                </select>
              </div>

              {/* Toggles */}
              <div className="flex gap-4">
                {[
                  { label: "In Stock", key: "inStock" },
                  { label: "Visible", key: "visible" },
                ].map(({ label, key }) => (
                  <button
                    key={key}
                    onClick={() => setForm((prev) => ({ ...prev, [key]: !prev[key as "inStock" | "visible"] }))}
                    className={`flex-1 py-3 text-[10px] font-black uppercase tracking-[0.25em] border transition-colors
                      ${(form as Record<string, unknown>)[key]
                        ? "border-[#22c55e] text-[#22c55e] bg-[#22c55e]/5"
                        : "border-[#2a2a2a] text-[#4a4a4a]"
                      }`}
                  >
                    {label}: {(form as Record<string, unknown>)[key] ? "Yes" : "No"}
                  </button>
                ))}
              </div>
            </div>

            <div className="px-6 pb-6">
              <button
                onClick={saveProduct}
                className="w-full flex items-center justify-center gap-2 bg-[#ff4500] text-[#0a0a0a] text-[10px] font-black uppercase tracking-[0.3em] py-4 hover:bg-[#cc3700] transition-colors"
              >
                <RiSaveLine size={13} /> {editingProduct ? "Save Changes" : "Add Product"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}