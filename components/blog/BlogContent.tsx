import { BlogSection } from "@/constants";

interface BlogContentProps {
  sections: BlogSection[];
}

export default function BlogContent({ sections }: BlogContentProps) {
  return (
    <div className="flex flex-col gap-8">
      {sections.map((section, i) => {
        switch (section.type) {
          case "paragraph":
            return (
              <p
                key={i}
                className="text-[#4a4a4a] text-base leading-[1.9] tracking-wide"
              >
                {section.text}
              </p>
            );

          case "heading":
            return (
              <h2
                key={i}
                className="text-[#f5f5f5] text-xl font-black uppercase tracking-[0.15em] pt-4"
              >
                {section.text}
              </h2>
            );

          case "quote":
            return (
              <blockquote
                key={i}
                className="border-l-2 border-[#ff4500] pl-6 py-2"
              >
                <p className="text-[#f5f5f5] text-base leading-relaxed italic tracking-wide">
                  &ldquo;{section.text}&rdquo;
                </p>
              </blockquote>
            );

          case "list":
            return (
              <ul key={i} className="flex flex-col gap-4">
                {section.items?.map((item, j) => (
                  <li key={j} className="flex items-start gap-4">
                    <span className="w-1.5 h-1.5 bg-[#ff4500] rounded-full shrink-0 mt-2" />
                    <span className="text-[#4a4a4a] text-base leading-relaxed tracking-wide">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            );

          default:
            return null;
        }
      })}
    </div>
  );
}