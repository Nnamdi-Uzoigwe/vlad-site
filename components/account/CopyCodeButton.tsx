"use client";

import { useState } from "react";
import { RiFileCopyLine, RiCheckLine } from "react-icons/ri";

interface CopyCodeButtonProps {
  code: string;
}

export default function CopyCodeButton({ code }: CopyCodeButtonProps) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    await navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <button
      onClick={handleCopy}
      className="text-[#4a4a4a] hover:text-[#ff4500] transition-colors ml-2"
      aria-label="Copy access code"
    >
      {copied ? (
        <RiCheckLine size={14} className="text-[#22c55e]" />
      ) : (
        <RiFileCopyLine size={14} />
      )}
    </button>
  );
}