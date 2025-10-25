"use client";
import { useState } from "react";
import { copyToClipboard } from "@/utils/copyToClipboard";

interface CopyButtonProps {
  text: string;
}

export default function CopyButton({ text }: CopyButtonProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    copyToClipboard(text, () => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  return (
    <button
      className={`copy-btn ${copied ? "copied" : ""}`}
      onClick={handleCopy}
    >
      {copied ? "✓ Copied!" : "Copy Code"}
    </button>
  );
}
