"use client";

import React from "react";
import {
  Undo2,
  Redo2,
  Download,
  BookOpen,
  Type,
  Maximize2,
  Palette,
  Check,
  RotateCcw,
  LogOut,
  User as UserIcon,
} from "lucide-react";
import { User } from "firebase/auth";

export interface ToolbarProps {
  font: string;
  setFont: (font: string) => void;
  size: "small" | "medium" | "large" | "xlarge";
  setSize: (size: "small" | "medium" | "large" | "xlarge") => void;
  color: string;
  setColor: (color: string) => void;
  canUndo: boolean;
  canRedo: boolean;
  onUndo: () => void;
  onRedo: () => void;
  onExportPdf: () => void;
  isExporting: boolean;
  onReset: () => void;
  user: User | { displayName?: string | null; email?: string | null; photoURL?: string | null } | null;
  onSignOut: () => void;
}

export const FONT_OPTIONS = [
  { id: "font-arial", label: "Arial", value: "arial", fontClass: "font-arial" },
  { id: "font-georgia", label: "Georgia", value: "georgia", fontClass: "font-georgia" },
  { id: "font-courier", label: "Courier New", value: "courier", fontClass: "font-courier" },
  { id: "font-times", label: "Times New Roman", value: "times", fontClass: "font-times" },
  { id: "font-caveat", label: "Caveat (El Yazısı)", value: "caveat", fontClass: "font-caveat" },
  { id: "font-indie", label: "Indie Flower", value: "indie", fontClass: "font-indie" },
];

export const SIZE_OPTIONS = [
  { id: "size-small", label: "Küçük", value: "small" as const, px: "14px" },
  { id: "size-medium", label: "Orta", value: "medium" as const, px: "18px" },
  { id: "size-large", label: "Büyük", value: "large" as const, px: "24px" },
  { id: "size-xlarge", label: "Çok Büyük", value: "xlarge" as const, px: "32px" },
];

export const COLOR_OPTIONS = [
  { label: "Mürekkep Siyahı", hex: "#1e293b" },
  { label: "Tükenmez Mavi", hex: "#1e40af" },
  { label: "Dolma Kalem Kırmızı", hex: "#991b1b" },
  { label: "Zümrüt Yeşili", hex: "#065f46" },
  { label: "Asil Mor", hex: "#581c87" },
  { label: "Kurşun Kalem Gri", hex: "#475569" },
  { label: "Keçe Uçlu Turuncu", hex: "#b45309" },
];

export const Toolbar: React.FC<ToolbarProps> = ({
  font,
  setFont,
  size,
  setSize,
  color,
  setColor,
  canUndo,
  canRedo,
  onUndo,
  onRedo,
  onExportPdf,
  isExporting,
  onReset,
  user,
  onSignOut,
}) => {
  return (
    <header className="sticky top-0 z-50 w-full bg-slate-900/95 backdrop-blur-md border-b border-slate-800 shadow-xl px-4 py-3 text-slate-200">
      <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-4">
        {/* Brand Logo & Title */}
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-emerald-500 to-teal-400 p-0.5 shadow-lg shadow-emerald-500/20">
            <div className="w-full h-full bg-slate-900 rounded-[10px] flex items-center justify-center">
              <BookOpen className="w-5 h-5 text-emerald-400" />
            </div>
          </div>
          <div>
            <h1 className="text-base font-bold tracking-tight text-white flex items-center gap-2">
              Çizgili Not Defteri
              <span className="text-[10px] bg-slate-800 text-emerald-400 border border-emerald-500/30 px-2 py-0.5 rounded-full font-medium">
                Auth Active
              </span>
            </h1>
            <p className="text-xs text-slate-400">Dijital Not Defteriniz</p>
          </div>
        </div>

        {/* Controls Group */}
        <div className="flex flex-wrap items-center gap-3">
          {/* Font Selection */}
          <div className="flex items-center bg-slate-800/80 rounded-lg p-1 border border-slate-700/60">
            <Type className="w-4 h-4 ml-2 mr-1.5 text-slate-400 hidden sm:block" />
            <select
              id="font-select"
              value={font}
              onChange={(e) => setFont(e.target.value)}
              className="bg-transparent text-xs font-medium text-slate-200 focus:outline-none cursor-pointer pr-2 py-1"
            >
              {FONT_OPTIONS.map((f) => (
                <option key={f.id} value={f.value} className="bg-slate-900 text-slate-200">
                  {f.label}
                </option>
              ))}
            </select>
          </div>

          {/* Size Selection */}
          <div className="flex items-center bg-slate-800/80 rounded-lg p-1 border border-slate-700/60">
            <Maximize2 className="w-4 h-4 ml-2 mr-1.5 text-slate-400 hidden sm:block" />
            <select
              id="size-select"
              value={size}
              onChange={(e) => setSize(e.target.value as any)}
              className="bg-transparent text-xs font-medium text-slate-200 focus:outline-none cursor-pointer pr-2 py-1"
            >
              {SIZE_OPTIONS.map((s) => (
                <option key={s.id} value={s.value} className="bg-slate-900 text-slate-200">
                  {s.label} ({s.px})
                </option>
              ))}
            </select>
          </div>

          {/* Color Palette */}
          <div className="flex items-center gap-1.5 bg-slate-800/80 px-2.5 py-1.5 rounded-lg border border-slate-700/60">
            <Palette className="w-4 h-4 mr-1 text-slate-400 hidden md:block" />
            <div className="flex items-center gap-1.5">
              {COLOR_OPTIONS.map((c) => (
                <button
                  key={c.hex}
                  type="button"
                  onClick={() => setColor(c.hex)}
                  title={c.label}
                  className={`w-5 h-5 rounded-full transition-transform hover:scale-110 flex items-center justify-center ${
                    color === c.hex
                      ? "ring-2 ring-emerald-400 ring-offset-2 ring-offset-slate-900 scale-110"
                      : "opacity-80 hover:opacity-100"
                  }`}
                  style={{ backgroundColor: c.hex }}
                >
                  {color === c.hex && (
                    <Check className="w-3 h-3 text-white drop-shadow" />
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Undo / Redo */}
          <div className="flex items-center bg-slate-800/80 rounded-lg p-0.5 border border-slate-700/60">
            <button
              type="button"
              onClick={onUndo}
              disabled={!canUndo}
              title="Geri Al (Ctrl+Z)"
              className={`p-1.5 rounded-md transition-colors ${
                canUndo
                  ? "text-slate-200 hover:bg-slate-700 hover:text-white"
                  : "text-slate-600 cursor-not-allowed"
              }`}
            >
              <Undo2 className="w-4 h-4" />
            </button>
            <div className="w-px h-4 bg-slate-700 my-auto" />
            <button
              type="button"
              onClick={onRedo}
              disabled={!canRedo}
              title="İleri Al (Ctrl+Y)"
              className={`p-1.5 rounded-md transition-colors ${
                canRedo
                  ? "text-slate-200 hover:bg-slate-700 hover:text-white"
                  : "text-slate-600 cursor-not-allowed"
              }`}
            >
              <Redo2 className="w-4 h-4" />
            </button>
          </div>

          {/* Reset Button */}
          <button
            type="button"
            onClick={onReset}
            title="Sıfırla / Temizle"
            className="p-2 rounded-lg bg-slate-800/80 hover:bg-rose-900/40 text-slate-400 hover:text-rose-300 border border-slate-700/60 transition-colors"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>

        {/* Action Group (PDF Export + User Profile & Sign Out at Far Right Corner) */}
        <div className="flex items-center gap-3">
          {/* PDF Download Button */}
          <button
            id="pdf-download-btn"
            type="button"
            onClick={onExportPdf}
            disabled={isExporting}
            className="flex items-center gap-2 bg-emerald-600 hover:bg-emerald-500 active:bg-emerald-700 text-white text-xs sm:text-sm font-semibold px-3.5 py-2 rounded-xl shadow-lg shadow-emerald-900/30 transition-all hover:scale-105 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
          >
            {isExporting ? (
              <>
                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                <span className="hidden sm:inline">Hazırlanıyor...</span>
              </>
            ) : (
              <>
                <Download className="w-4 h-4" />
                <span>PDF Olarak İndir</span>
              </>
            )}
          </button>

          {/* User Profile & Sign Out Corner */}
          {user && (
            <div className="flex items-center gap-2.5 pl-2 border-l border-slate-700/80">
              {/* User Photo */}
              <div
                className="w-8 h-8 rounded-full overflow-hidden border border-slate-600 bg-slate-800 flex items-center justify-center shrink-0 shadow"
                title={user.displayName || user.email || "Kullanıcı"}
              >
                {user.photoURL ? (
                  <img
                    src={user.photoURL}
                    alt={user.displayName || "Profil Resmi"}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <UserIcon className="w-4 h-4 text-slate-300" />
                )}
              </div>

              {/* Sign Out Button */}
              <button
                type="button"
                onClick={onSignOut}
                title="Çıkış Yap"
                className="flex items-center gap-1.5 text-xs font-semibold text-rose-400 hover:text-rose-300 bg-rose-950/50 hover:bg-rose-900/70 border border-rose-800/60 px-2.5 py-1.5 rounded-lg transition-colors cursor-pointer"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span className="hidden md:inline">Çıkış Yap</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};
