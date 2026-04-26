import Link from "next/link";
import { RiArrowRightLine } from "react-icons/ri";
import { BlogPost } from "@/constants";

interface RelatedPostsProps {
  posts: BlogPost[];
}

export default function RelatedPosts({ posts }: RelatedPostsProps) {
  if (posts.length === 0) return null;

  return (
    <section className="border-t border-[#1c1c1c] pt-16 mt-16">

      {/* Header */}
      <div className="flex items-center gap-3 mb-12">
        <span className="w-8 h-px bg-[#ff4500] block shrink-0" />
        <span className="text-[#ff4500] text-[10px] font-semibold uppercase tracking-[0.4em]">
          Related Posts
        </span>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-[#1c1c1c]">
        {posts.map((post) => (
          <Link
            key={post.id}
            href={`/blog/${post.slug}`}
            className="group bg-[#0a0a0a] border border-[#1c1c1c] p-8 flex flex-col gap-5 no-underline hover:border-[#ff4500] transition-colors duration-200"
          >
            {/* Category + meta */}
            <div className="flex items-center gap-3">
              <span className="text-[#ff4500] text-[9px] font-bold uppercase tracking-[0.3em]">
                {post.category}
              </span>
              <span className="w-px h-3 bg-[#2a2a2a]" />
              <span className="text-[#4a4a4a] text-[10px] uppercase tracking-[0.2em]">
                {post.date}
              </span>
              <span className="w-px h-3 bg-[#2a2a2a]" />
              <span className="text-[#4a4a4a] text-[10px] uppercase tracking-[0.2em]">
                {post.readTime}
              </span>
            </div>

            {/* Title */}
            <h3 className="text-[#f5f5f5] text-sm font-bold uppercase tracking-[0.15em] leading-snug group-hover:text-[#ff4500] transition-colors duration-200">
              {post.title}
            </h3>

            {/* Excerpt */}
            <p className="text-[#4a4a4a] text-sm leading-relaxed flex-1">
              {post.excerpt}
            </p>

            {/* Read more */}
            <div className="flex items-center gap-2 text-[#ff4500] text-[10px] uppercase tracking-[0.25em] font-semibold">
              Read More
              <RiArrowRightLine
                size={13}
                className="group-hover:translate-x-1 transition-transform duration-200"
              />
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}