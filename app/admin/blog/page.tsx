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
import { ADMIN_BLOG_POSTS, AdminBlogPost } from "@/constants";

const EMPTY_FORM = { title: "", category: "Announcements", published: false };

export default function AdminBlogPage() {
  const [posts, setPosts] = useState<AdminBlogPost[]>(ADMIN_BLOG_POSTS);
  const [showForm, setShowForm] = useState(false);
  const [editingPost, setEditingPost] = useState<AdminBlogPost | null>(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [deleteConfirmId, setDeleteConfirmId] = useState<string | null>(null);

  function openAdd() {
    setEditingPost(null);
    setForm(EMPTY_FORM);
    setShowForm(true);
  }

  function openEdit(post: AdminBlogPost) {
    setEditingPost(post);
    setForm({ title: post.title, category: post.category, published: post.published });
    setShowForm(true);
  }

  function savePost() {
    if (!form.title) return;
    const slug = form.title.toLowerCase().replace(/\s+/g, "-").replace(/[^a-z0-9-]/g, "");
    if (editingPost) {
      setPosts((prev) => prev.map((p) => p.id === editingPost.id ? { ...p, ...form, slug } : p));
    } else {
      const newPost: AdminBlogPost = {
        id: `b${Date.now()}`,
        title: form.title,
        slug,
        category: form.category,
        date: new Date().toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" }),
        published: form.published,
      };
      setPosts((prev) => [newPost, ...prev]);
    }
    setShowForm(false);
  }

  function togglePublish(id: string) {
    setPosts((prev) => prev.map((p) => p.id === id ? { ...p, published: !p.published } : p));
  }

  function deletePost(id: string) {
    setPosts((prev) => prev.filter((p) => p.id !== id));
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
          <h1 className="text-[#f5f5f5] font-black uppercase text-4xl tracking-tight leading-none">Blog</h1>
          <p className="text-[#4a4a4a] text-sm mt-3">{posts.length} posts · {posts.filter((p) => p.published).length} published</p>
        </div>
        <button
          onClick={openAdd}
          className="flex items-center gap-2 bg-[#ff4500] text-[#0a0a0a] text-[10px] font-black uppercase tracking-[0.25em] px-5 py-3 hover:bg-[#cc3700] transition-colors shrink-0"
        >
          <RiAddLine size={14} /> New Post
        </button>
      </div>

      {/* Table */}
      <div className="flex flex-col border border-[#1c1c1c] divide-y divide-[#1c1c1c]">
        <div className="hidden md:grid grid-cols-[1fr_auto_auto_auto_auto] gap-4 px-5 py-3 bg-[#0f0f0f]">
          {["Title", "Category", "Date", "Status", "Actions"].map((h) => (
            <span key={h} className="text-[9px] font-bold uppercase tracking-[0.3em] text-[#4a4a4a]">{h}</span>
          ))}
        </div>

        {posts.map((post) => (
          <div key={post.id} className="grid grid-cols-[1fr_auto] md:grid-cols-[1fr_auto_auto_auto_auto] gap-4 items-center px-5 py-4 hover:bg-[#0f0f0f] transition-colors">
            {/* Title */}
            <div className="flex flex-col gap-0.5 min-w-0">
              <span className="text-[#f5f5f5] text-xs font-bold uppercase tracking-widest truncate">{post.title}</span>
              <span className="text-[#4a4a4a] text-[10px] font-mono truncate">/{post.slug}</span>
            </div>
            {/* Category */}
            <span className="hidden md:block text-[#4a4a4a] text-[10px] uppercase tracking-[0.15em]">{post.category}</span>
            {/* Date */}
            <span className="hidden md:block text-[#4a4a4a] text-[10px] uppercase tracking-[0.15em]">{post.date}</span>
            {/* Publish toggle */}
            <button
              onClick={() => togglePublish(post.id)}
              className={`hidden md:flex items-center gap-1.5 text-[9px] font-black uppercase tracking-[0.2em] px-2 py-1 border transition-colors
                ${post.published
                  ? "border-[#22c55e] text-[#22c55e] hover:border-[#4a4a4a] hover:text-[#4a4a4a]"
                  : "border-[#2a2a2a] text-[#4a4a4a] hover:border-[#22c55e] hover:text-[#22c55e]"
                }`}
            >
              {post.published ? <><RiEyeLine size={11} /> Published</> : <><RiEyeOffLine size={11} /> Draft</>}
            </button>
            {/* Actions */}
            <div className="flex items-center gap-2">
              <button onClick={() => openEdit(post)} className="w-8 h-8 flex items-center justify-center border border-[#2a2a2a] text-[#4a4a4a] hover:border-[#ff4500] hover:text-[#ff4500] transition-colors" title="Edit">
                <RiEditLine size={13} />
              </button>
              <button onClick={() => setDeleteConfirmId(post.id)} className="w-8 h-8 flex items-center justify-center border border-[#2a2a2a] text-[#4a4a4a] hover:border-red-500 hover:text-red-500 transition-colors" title="Delete">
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
            <h3 className="text-[#f5f5f5] text-sm font-black uppercase tracking-[0.2em]">Delete Post?</h3>
            <p className="text-[#4a4a4a] text-sm leading-relaxed">This will permanently remove the post and its content.</p>
            <div className="flex gap-3">
              <button onClick={() => deletePost(deleteConfirmId)} className="flex-1 py-3 bg-red-500/10 border border-red-500 text-red-500 text-[10px] font-black uppercase tracking-[0.25em] hover:bg-red-500/20 transition-colors">Delete</button>
              <button onClick={() => setDeleteConfirmId(null)} className="flex-1 py-3 border border-[#2a2a2a] text-[#4a4a4a] text-[10px] font-black uppercase tracking-[0.25em] hover:border-[#4a4a4a] hover:text-[#f5f5f5] transition-colors">Cancel</button>
            </div>
          </div>
        </div>
      )}

      {/* Add/Edit modal */}
      {showForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center px-6" style={{ backgroundColor: "rgba(0,0,0,0.8)" }}>
          <div className="bg-[#0f0f0f] border border-[#1c1c1c] w-full max-w-lg flex flex-col">
            <div className="flex items-center justify-between px-6 py-4 border-b border-[#1c1c1c]">
              <span className="text-[#f5f5f5] text-xs font-black uppercase tracking-[0.2em]">
                {editingPost ? "Edit Post" : "New Post"}
              </span>
              <button onClick={() => setShowForm(false)} className="text-[#4a4a4a] hover:text-[#f5f5f5] transition-colors"><RiCloseLine size={18} /></button>
            </div>

            <div className="flex flex-col gap-5 px-6 py-6">
              {/* Title */}
              <div className="flex flex-col gap-2">
                <label className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#f5f5f5]">Title</label>
                <input
                  type="text"
                  placeholder="Post title"
                  value={form.title}
                  onChange={(e) => setForm((prev) => ({ ...prev, title: e.target.value }))}
                  className="w-full bg-[#111] border border-[#2a2a2a] px-4 py-3 text-sm text-[#f5f5f5] placeholder:text-[#4a4a4a] outline-none focus:border-[#ff4500] transition-colors"
                />
              </div>

              {/* Category */}
              <div className="flex flex-col gap-2">
                <label className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#f5f5f5]">Category</label>
                <select
                  value={form.category}
                  onChange={(e) => setForm((prev) => ({ ...prev, category: e.target.value }))}
                  className="w-full bg-[#111] border border-[#2a2a2a] px-4 py-3 text-sm text-[#f5f5f5] outline-none focus:border-[#ff4500] transition-colors"
                >
                  {["Announcements", "Membership", "Catalogue", "General"].map((c) => (
                    <option key={c} value={c} className="bg-[#1c1c1c]">{c}</option>
                  ))}
                </select>
              </div>

              {/* Publish toggle */}
              <button
                onClick={() => setForm((prev) => ({ ...prev, published: !prev.published }))}
                className={`py-3 text-[10px] font-black uppercase tracking-[0.25em] border transition-colors
                  ${form.published
                    ? "border-[#22c55e] text-[#22c55e] bg-[#22c55e]/5"
                    : "border-[#2a2a2a] text-[#4a4a4a]"
                  }`}
              >
                {form.published ? "Published" : "Draft — Click to Publish"}
              </button>
            </div>

            <div className="px-6 pb-6">
              <button
                onClick={savePost}
                className="w-full flex items-center justify-center gap-2 bg-[#ff4500] text-[#0a0a0a] text-[10px] font-black uppercase tracking-[0.3em] py-4 hover:bg-[#cc3700] transition-colors"
              >
                <RiSaveLine size={13} /> {editingPost ? "Save Changes" : "Create Post"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}