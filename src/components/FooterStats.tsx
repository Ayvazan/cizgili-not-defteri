"use client";

import React from "react";
import { FileText, Hash, Layers, Keyboard } from "lucide-react";

export interface FooterStatsProps {
  content: string;
}

export const FooterStats: React.FC<FooterStatsProps> = ({ content }) => {
  const charCount = content.length;
  const wordCount = content.trim() ? content.trim().split(/\s+/).length : 0;
  const lineCount = content ? content.split("\n").length : 1;

  return (
    <footer className="w-full max-w-4xl mx-auto my-6 px-4 py-3 bg-slate-900/80 backdrop-blur-md rounded-2xl border border-slate-800 text-xs text-slate-400 flex flex-wrap items-center justify-between gap-4 shadow-lg">
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-1.5 font-medium text-slate-300">
          <FileText className="w-4 h-4 text-emerald-400" />
          <span>Karakter: <strong className="text-white">{charCount}</strong></span>
        </div>
        <div className="flex items-center gap-1.5 font-medium text-slate-300">
          <Hash className="w-4 h-4 text-blue-400" />
          <span>Kelime: <strong className="text-white">{wordCount}</strong></span>
        </div>
        <div className="flex items-center gap-1.5 font-medium text-slate-300">
          <Layers className="w-4 h-4 text-purple-400" />
          <span>Satır: <strong className="text-white">{lineCount}</strong></span>
        </div>
      </div>

      <div className="flex items-center gap-2 text-slate-500">
        <Keyboard className="w-4 h-4 text-slate-400" />
        <span>Kısayollar: <kbd className="px-1.5 py-0.5 bg-slate-800 text-slate-300 rounded border border-slate-700 text-[10px]">Ctrl+Z</kbd> Geri Al &bull; <kbd className="px-1.5 py-0.5 bg-slate-800 text-slate-300 rounded border border-slate-700 text-[10px]">Ctrl+Y</kbd> İleri Al</span>
      </div>
    </footer>
  );
};
