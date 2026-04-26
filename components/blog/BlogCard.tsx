import Link from "next/link";
import { RiArrowRightLine } from "react-icons/ri";
import { BlogPost } from "@/types";

interface BlogCardProps {
  post: BlogPost;
}

export default function BlogCard({ post }: BlogCardProps) {
  return (
    <Link
      href={`/blog/${post.slug}`}
      className="group bg-[#0a0a0a] border border-[#1c1c1c] p-8 flex flex-col gap-6 hover:border-[#ff4500] transition-colors duration-200"
    >
      {/* Meta */}
      <div className="flex items-center gap-4">
        <span className="text-[#4a4a4a] text-xs uppercase tracking-widest">
          {post.date}
        </span>
        <span className="w-1 h-1 bg-[#4a4a4a] rounded-full" />
        <span className="text-[#4a4a4a] text-xs uppercase tracking-widest">
          {post.readTime}
        </span>
      </div>

      {/* Title */}
      <h3 className="text-[#f5f5f5] font-bold uppercase tracking-wide text-base leading-snug group-hover:text-[#ff4500] transition-colors duration-200">
        {post.title}
      </h3>

      {/* Excerpt */}
      <p className="text-[#4a4a4a] text-sm leading-relaxed tracking-wide flex-1">
        {post.excerpt}
      </p>

      {/* Read more */}
      <div className="flex items-center gap-2 text-[#ff4500] text-xs uppercase tracking-widest">
        Read More <RiArrowRightLine size={14} className="group-hover:translate-x-1 transition-transform duration-200" />
      </div>
    </Link>
  );
}