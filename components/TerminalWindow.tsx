"use client";
import { ReactNode } from "react";

interface TerminalWindowProps {
  filename: string;
  children: ReactNode;
}

export default function TerminalWindow({ filename, children }: TerminalWindowProps) {
  return (
    <div
      className="rounded-lg overflow-hidden border border-[rgba(0,255,65,0.15)]"
      style={{
        background: "#080810",
        boxShadow: "0 0 30px rgba(0,255,65,0.05)",
      }}
    >
      {/* Title bar */}
      <div className="flex items-center justify-between px-4 py-2.5 border-b border-[rgba(0,255,65,0.1)] bg-[#0a0a14]">
        <div className="flex items-center gap-2">
          <span className="w-3 h-3 rounded-full bg-[#ff5f57]" />
          <span className="w-3 h-3 rounded-full bg-[#febc2e]" />
          <span className="w-3 h-3 rounded-full bg-[#28c840]" />
        </div>
        <span className="font-mono text-[11px] text-text-dim tracking-wider">
          {filename}
        </span>
        <span className="font-mono text-[10px] text-text-dim">[zsh]</span>
      </div>
      {/* Terminal body */}
      <div className="p-5 md:p-6 font-mono text-xs sm:text-sm leading-relaxed overflow-x-auto">
        {children}
      </div>
    </div>
  );
}
