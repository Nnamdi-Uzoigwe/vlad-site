import Link from "next/link";
import { RiArrowRightLine } from "react-icons/ri";
import BlogCard from "../blog/BlogCard";
import { MOCK_BLOG_POSTS } from "@/constants";

export default function BlogPreview() {
  const posts = MOCK_BLOG_POSTS.slice(0, 3);

  return (
    <section className="bg-[#0a0a0a] py-24 px-6 border-t border-[#1c1c1c]">
      <div className="max-w-7xl mx-auto">

        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <span className="w-8 h-px bg-[#ff4500]" />
              <span className="text-[#ff4500] text-xs tracking-[0.4em] uppercase font-medium">
                From The Blog
              </span>
            </div>
            <h2 className="text-[clamp(2rem,5vw,4rem)] font-black uppercase text-[#f5f5f5] leading-tight">
              Latest <br /> Posts
            </h2>
          </div>

          <Link
            href="/blog"
            className="flex items-center gap-2 text-sm uppercase tracking-widest text-[#ff4500] hover:text-[#f5f5f5] transition-colors self-start md:self-auto"
          >
            All Posts <RiArrowRightLine size={16} />
          </Link>
        </div>

        {/* Blog Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-[#1c1c1c]">
          {posts.map((post) => (
            <BlogCard key={post.id} post={post} />
          ))}
        </div>
      </div>
    </section>
  );
}