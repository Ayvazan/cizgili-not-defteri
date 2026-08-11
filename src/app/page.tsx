"use client";

import React, { useState, useEffect, useCallback, useRef } from "react";
import { Toolbar } from "@/components/Toolbar";
import { Notepad } from "@/components/Notepad";
import { FooterStats } from "@/components/FooterStats";
import { LoginScreen } from "@/components/LoginScreen";
import { exportToPdf } from "@/utils/exportPdf";
import { onAuthChange, signOutUser } from "@/lib/firebase";

interface NoteState {
  title: string;
  date: string;
  content: string;
  font: string;
  size: "small" | "medium" | "large" | "xlarge";
  color: string;
}

const DEFAULT_NOTE: NoteState = {
  title: "Fiziksel Çizgili Not Defteri Deneyimi",
  date: new Date().toISOString().split("T")[0],
  content: `Çizgili Not Defteri Uygulamasına Hoş Geldiniz!

Bu dijital not defteri, tıpkı gerçek bir defter yaprağı gibi görünmek ve hissettirmek üzere tasarlandı:

• Mavi Yatay Çizgiler: Notlarınızın düzgün ve okunaklı olmasını sağlar.
• Sol Marjin Çizgisi: Klasik pembe/kırmızı kenar çizgisi.
• Esnek Özelleştirme: Üst araç çubuğundan font, boyut ve mürekkep rengini anında değiştirebilirsiniz.
• Geçmiş Yönetimi: Geri Al (Undo) ve İleri Al (Redo) butonları ile hata yapmaktan korkmayın.

İşiniz bittiğinde en sağdaki yeşil 'PDF Olarak İndir' butonuna tıklayarak bu sayfayı olduğu gibi PDF formatında bilgisayarınıza indirebilirsiniz.

Mutlu not almalar!`,
  font: "caveat",
  size: "medium",
  color: "#1e293b",
};

export default function Home() {
  const [isMounted, setIsMounted] = useState<boolean>(false);
  const [user, setUser] = useState<any | null>(null);
  const [isAuthLoading, setIsAuthLoading] = useState<boolean>(true);
  const [isDemoUser, setIsDemoUser] = useState<boolean>(false);

  const [state, setState] = useState<NoteState>(DEFAULT_NOTE);
  const [history, setHistory] = useState<NoteState[]>([DEFAULT_NOTE]);
  const [historyIndex, setHistoryIndex] = useState<number>(0);
  const [isExporting, setIsExporting] = useState<boolean>(false);
  const isUndoRedoAction = useRef<boolean>(false);

  // Client mount check
  useEffect(() => {
    setIsMounted(true);
  }, []);

  // Subscribe to Firebase Auth State Changes after client mount
  useEffect(() => {
    if (!isMounted) return;

    let isSubscribed = true;
    const timer = setTimeout(() => {
      if (isSubscribed) {
        setIsAuthLoading(false);
      }
    }, 600);

    try {
      const unsubscribe = onAuthChange((firebaseUser) => {
        if (!isSubscribed) return;
        clearTimeout(timer);
        if (firebaseUser) {
          setUser(firebaseUser);
          setIsDemoUser(false);
        } else if (!isDemoUser) {
          setUser(null);
        }
        setIsAuthLoading(false);
      });

      return () => {
        isSubscribed = false;
        clearTimeout(timer);
        if (unsubscribe) unsubscribe();
      };
    } catch (err) {
      console.warn("Firebase Auth listener error, unlocking login screen", err);
      setIsAuthLoading(false);
    }
  }, [isMounted, isDemoUser]);

  // Load saved note from LocalStorage on mount
  useEffect(() => {
    if (!isMounted) return;
    try {
      const saved = localStorage.getItem("cizgili_not_defteri_data");
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed.content !== undefined) {
          setState(parsed);
          setHistory([parsed]);
          setHistoryIndex(0);
        }
      }
    } catch (e) {
      console.warn("Failed to load local storage state", e);
    }
  }, [isMounted]);

  // Save note to localStorage
  useEffect(() => {
    if (!isMounted) return;
    try {
      localStorage.setItem("cizgili_not_defteri_data", JSON.stringify(state));
    } catch (e) {
      console.warn("Failed to save state to local storage", e);
    }
  }, [state, isMounted]);

  const pushToHistory = useCallback(
    (newState: NoteState) => {
      if (isUndoRedoAction.current) {
        isUndoRedoAction.current = false;
        return;
      }
      setHistory((prev) => {
        const newHistory = prev.slice(0, historyIndex + 1);
        const last = newHistory[newHistory.length - 1];
        if (
          last &&
          last.title === newState.title &&
          last.content === newState.content &&
          last.font === newState.font &&
          last.size === newState.size &&
          last.color === newState.color &&
          last.date === newState.date
        ) {
          return prev;
        }
        return [...newHistory, newState];
      });
      setHistoryIndex((prev) => prev + 1);
    },
    [historyIndex]
  );

  const updateState = (updater: Partial<NoteState>) => {
    setState((prev) => {
      const next = { ...prev, ...updater };
      pushToHistory(next);
      return next;
    });
  };

  const handleUndo = useCallback(() => {
    if (historyIndex > 0) {
      isUndoRedoAction.current = true;
      const prevIndex = historyIndex - 1;
      setHistoryIndex(prevIndex);
      setState(history[prevIndex]);
    }
  }, [historyIndex, history]);

  const handleRedo = useCallback(() => {
    if (historyIndex < history.length - 1) {
      isUndoRedoAction.current = true;
      const nextIndex = historyIndex + 1;
      setHistoryIndex(nextIndex);
      setState(history[nextIndex]);
    }
  }, [historyIndex, history]);

  // Keyboard shortcut listener
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "z") {
        if (e.shiftKey) {
          e.preventDefault();
          handleRedo();
        } else {
          e.preventDefault();
          handleUndo();
        }
      } else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "y") {
        e.preventDefault();
        handleRedo();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [handleUndo, handleRedo]);

  const handleReset = () => {
    if (confirm("Notunuzu sıfırlamak istediğinize emin misiniz?")) {
      const emptyNote: NoteState = {
        title: "",
        date: new Date().toISOString().split("T")[0],
        content: "",
        font: "arial",
        size: "medium",
        color: "#1e293b",
      };
      setState(emptyNote);
      pushToHistory(emptyNote);
    }
  };

  const handleExportPdf = async () => {
    setIsExporting(true);
    try {
      await exportToPdf("notepad-paper-sheet", state.title || "Cizgili_Not_Defteri");
    } finally {
      setIsExporting(false);
    }
  };

  const handleSignOut = async () => {
    try {
      await signOutUser();
    } catch (e) {
      console.warn("Sign out failed", e);
    }
    setUser(null);
    setIsDemoUser(false);
  };

  const handleDemoLogin = () => {
    setIsDemoUser(true);
    setUser({
      displayName: "Demo Kullanıcı",
      email: "demo@notdefteri.com",
      photoURL: null,
    });
  };

  // Prevent SSR Mismatch
  if (!isMounted) {
    return <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center text-slate-300" />;
  }

  // Auth Loading Screen with ultra-fast safety unlock
  if (isAuthLoading) {
    return (
      <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center text-slate-300">
        <div className="w-10 h-10 border-4 border-emerald-500/30 border-t-emerald-400 rounded-full animate-spin mb-4" />
        <p className="text-xs font-medium tracking-wide text-slate-400 animate-pulse">
          Oturum Durumu Kontrol Ediliyor...
        </p>
      </div>
    );
  }

  // Render LoginScreen if no user is signed in
  if (!user) {
    return <LoginScreen onDemoLogin={handleDemoLogin} />;
  }

  // Authenticated User Workspace
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col justify-between selection:bg-rose-500 selection:text-white">
      {/* Top Fixed Toolbar */}
      <Toolbar
        font={state.font}
        setFont={(font) => updateState({ font })}
        size={state.size}
        setSize={(size) => updateState({ size })}
        color={state.color}
        setColor={(color) => updateState({ color })}
        canUndo={historyIndex > 0}
        canRedo={historyIndex < history.length - 1}
        onUndo={handleUndo}
        onRedo={handleRedo}
        onExportPdf={handleExportPdf}
        isExporting={isExporting}
        onReset={handleReset}
        user={user}
        onSignOut={handleSignOut}
      />

      {/* Main Content Workspace */}
      <main className="flex-1 container mx-auto px-4 py-6 flex flex-col items-center">
        <Notepad
          title={state.title}
          setTitle={(title) => updateState({ title })}
          date={state.date}
          setDate={(date) => updateState({ date })}
          content={state.content}
          setContent={(content) => updateState({ content })}
          font={state.font}
          size={state.size}
          color={state.color}
        />

        {/* Footer Stats & Shortcuts */}
        <FooterStats content={state.content} />
      </main>
    </div>
  );
}
