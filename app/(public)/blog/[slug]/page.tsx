import { notFound } from "next/navigation";
import Link from "next/link";
import { RiArrowLeftLine, RiTimeLine, RiCalendarLine } from "react-icons/ri";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import BlogContent from "@/components/blog/BlogContent";
import RelatedPosts from "@/components/blog/RelatedPosts";
import { BLOG_POSTS } from "@/constants";

interface BlogDetailPageProps {
  params: { slug: string };
}

export async function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: BlogDetailPageProps) {
  const post = BLOG_POSTS.find((p) => p.slug === params.slug);
  if (!post) return {};
  return {
    title: `${post.title} — VLAD Store`,
    description: post.excerpt,
  };
}

export default function BlogDetailPage({ params }: BlogDetailPageProps) {
  const post = BLOG_POSTS.find((p) => p.slug === params.slug);

  if (!post) notFound();

  // Related = other posts excluding current, max 2
  const related = BLOG_POSTS.filter((p) => p.slug !== params.slug).slice(0, 2);

  return (
    <main className="bg-[#0a0a0a] min-h-screen">
      <Navbar />

      {/* ── Article Header ── */}
      <section className="pt-40 pb-16 px-6 border-b border-[#1c1c1c]">
        <div className="max-w-3xl mx-auto">

          {/* Back link */}
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-[#4a4a4a] text-[10px] uppercase tracking-[0.3em] hover:text-[#ff4500] transition-colors no-underline mb-12"
          >
            <RiArrowLeftLine size={13} /> Back to Blog
          </Link>

          {/* Category */}
          <div className="flex items-center gap-3 mb-6">
            <span className="w-8 h-px bg-[#ff4500] block shrink-0" />
            <span className="text-[#ff4500] text-[10px] font-semibold uppercase tracking-[0.4em]">
              {post.category}
            </span>
          </div>

          {/* Title */}
          <h1
            className="text-[#f5f5f5] font-black uppercase leading-[0.92] tracking-tight mb-8"
            style={{ fontSize: "clamp(2.2rem, 5vw, 4rem)" }}
          >
            {post.title}
          </h1>

          {/* Excerpt */}
          <p className="text-[#4a4a4a] text-base leading-relaxed max-w-xl mb-10">
            {post.excerpt}
          </p>

          {/* Meta strip */}
          <div className="flex items-center gap-6 border-t border-[#1c1c1c] pt-8">
            <div className="flex items-center gap-2 text-[#4a4a4a] text-[10px] uppercase tracking-[0.2em]">
              <RiCalendarLine size={13} />
              {post.date}
            </div>
            <span className="w-px h-4 bg-[#2a2a2a]" />
            <div className="flex items-center gap-2 text-[#4a4a4a] text-[10px] uppercase tracking-[0.2em]">
              <RiTimeLine size={13} />
              {post.readTime}
            </div>
          </div>
        </div>
      </section>

      {/* ── Article Body ── */}
      <section className="py-20 px-6">
        <div className="max-w-3xl mx-auto">

          <BlogContent sections={post.content} />

          {/* Related Posts */}
          <RelatedPosts posts={related} />

          {/* Back to blog — bottom */}
          <div className="border-t border-[#1c1c1c] mt-16 pt-10">
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 text-[#4a4a4a] text-[10px] uppercase tracking-[0.3em] hover:text-[#ff4500] transition-colors no-underline"
            >
              <RiArrowLeftLine size={13} /> All Posts
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}