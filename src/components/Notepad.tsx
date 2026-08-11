"use client";

import React, { useRef, useEffect } from "react";
import { Calendar, Tag } from "lucide-react";

export interface NotepadProps {
  title: string;
  setTitle: (title: string) => void;
  date: string;
  setDate: (date: string) => void;
  content: string;
  setContent: (content: string) => void;
  font: string;
  size: "small" | "medium" | "large" | "xlarge";
  color: string;
}

export const FONT_CLASSES: Record<string, string> = {
  arial: "font-arial",
  georgia: "font-georgia",
  courier: "font-courier",
  times: "font-times",
  caveat: "font-caveat",
  indie: "font-indie",
  dancing: "font-dancing",
};

export const SIZE_CONFIG: Record<
  "small" | "medium" | "large" | "xlarge",
  { fontSize: string; lineHeight: string; ruleClass: string }
> = {
  small: {
    fontSize: "14px",
    lineHeight: "32px",
    ruleClass: "ruled-lines-small",
  },
  medium: {
    fontSize: "18px",
    lineHeight: "36px",
    ruleClass: "ruled-lines-medium",
  },
  large: {
    fontSize: "24px",
    lineHeight: "44px",
    ruleClass: "ruled-lines-large",
  },
  xlarge: {
    fontSize: "32px",
    lineHeight: "52px",
    ruleClass: "ruled-lines-xlarge",
  },
};

export const Notepad: React.FC<NotepadProps> = ({
  title,
  setTitle,
  date,
  setDate,
  content,
  setContent,
  font,
  size,
  color,
}) => {
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const fontClass = FONT_CLASSES[font] || "font-arial";
  const sizeConfig = SIZE_CONFIG[size] || SIZE_CONFIG.medium;

  // Auto-resize textarea height seamlessly
  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
      const scrollHeight = textareaRef.current.scrollHeight;
      const minHeight = 700;
      textareaRef.current.style.height = `${Math.max(scrollHeight, minHeight)}px`;
    }
  }, [content, size, font]);

  return (
    <div className="relative mx-auto my-6 transition-all duration-300">
      {/* Top Spiral Rings */}
      <div className="absolute -top-3 left-0 right-0 z-20 flex justify-between px-12 pointer-events-none">
        {Array.from({ length: 14 }).map((_, i) => (
          <div key={i} className="flex flex-col items-center">
            <div className="w-3 h-6 bg-gradient-to-r from-slate-400 via-slate-200 to-slate-500 rounded-full shadow-md border border-slate-600/40" />
            <div className="w-2.5 h-2.5 bg-slate-950 rounded-full -mt-4 shadow-inner" />
          </div>
        ))}
      </div>

      {/* Main Paper Sheet */}
      <div
        id="notepad-paper-sheet"
        className="notepad-paper relative w-full max-w-[850px] min-h-[1050px] rounded-lg p-6 sm:p-10 transition-all duration-300 overflow-hidden"
        style={{ backgroundColor: "#fdfbf7", color: "#1e293b" }}
      >
        {/* Left Red/Magenta Vertical Margin Line */}
        <div className="margin-line-left" style={{ backgroundColor: "#ec4899" }} />

        {/* Paper Header Section */}
        <div
          className="relative z-10 pl-[88px] pr-4 pt-4 pb-4 mb-4 flex flex-wrap items-end justify-between gap-4"
          style={{ borderBottom: "2px solid #f43f5e" }}
        >
          {/* Note Title Input */}
          <div className="flex-1 min-w-[200px]">
            <label
              className="text-[11px] uppercase tracking-wider font-semibold flex items-center gap-1 mb-1"
              style={{ color: "#e11d48" }}
            >
              <Tag className="w-3 h-3" /> NOT BAŞLIĞI
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Not Başlığını Buraya Yazın..."
              className={`w-full bg-transparent font-bold border-none outline-none focus:ring-0 placeholder:text-slate-400/70 ${fontClass}`}
              style={{
                fontSize: size === "small" ? "20px" : size === "medium" ? "24px" : "28px",
                color: color || "#1e293b",
              }}
            />
          </div>

          {/* Date Picker Input */}
          <div className="flex items-center gap-2 pb-1" style={{ borderBottom: "1px solid #fda4af" }}>
            <Calendar className="w-4 h-4" style={{ color: "#e11d48" }} />
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="bg-transparent text-xs font-semibold focus:outline-none cursor-pointer"
              style={{ color: "#475569" }}
            />
          </div>
        </div>

        {/* Ruled Lines Content Area */}
        <div className={`relative z-10 min-h-[750px] ${sizeConfig.ruleClass}`}>
          <textarea
            ref={textareaRef}
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="Notlarınızı buraya yazmaya başlayın..."
            className={`w-full min-h-[750px] bg-transparent resize-none border-none outline-none focus:ring-0 pl-[88px] pr-6 pt-0 ${fontClass} leading-none tracking-normal`}
            style={{
              fontSize: sizeConfig.fontSize,
              lineHeight: sizeConfig.lineHeight,
              color: color || "#1e293b",
            }}
            spellCheck={false}
          />
        </div>

        {/* Page Footer Margin Detail */}
        <div
          className="relative z-10 pl-[88px] pt-6 flex justify-between items-center text-[11px] font-sans mt-8"
          style={{ borderTop: "1px solid #e2e8f0", color: "#94a3b8" }}
        >
          <span>Çizgili Not Defteri Sayfası</span>
          <span>Masaüstü Not Defteri</span>
        </div>
      </div>
    </div>
  );
};
