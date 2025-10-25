"use client";
import { useEffect, useState } from "react";
import { highlightCode } from "@/utils/highlightCode";
import CopyButton from "./CopyButton";

interface CodeDisplayProps {
  code: string;
  title?: string;
}

export default function CodeDisplay({ code, title = "HTML" }: CodeDisplayProps) {
  const [highlighted, setHighlighted] = useState("");

  useEffect(() => {
    setHighlighted(highlightCode(code));
  }, [code]);

  return (
    <div className="rounded-xl overflow-hidden shadow-2xl bg-[#1e1e2e] text-gray-200">
      {/* Window Header */}
      <div className="flex items-center gap-2 px-4 py-2 bg-[#2d2d3d] border-b border-[#3d3d4d] relative">
        <div className="w-3 h-3 rounded-full bg-red-500" />
        <div className="w-3 h-3 rounded-full bg-yellow-400" />
        <div className="w-3 h-3 rounded-full bg-green-500" />
        <div className="flex-1 text-center text-sm text-gray-400 font-semibold">
          {title}
        </div>
        <div className="absolute right-3 bg-green-500 w-6 h-6 rounded-full flex items-center justify-center text-white font-bold">
          ✓
        </div>
      </div>

      {/* Code Content */}
      <div
        className="p-4 font-mono text-sm leading-relaxed overflow-x-auto"
        dangerouslySetInnerHTML={{ __html: highlighted }}
      />

      <CopyButton text={code} />
    </div>
  );
}
