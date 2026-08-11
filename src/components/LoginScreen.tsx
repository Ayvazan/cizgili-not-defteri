"use client";

import React, { useState } from "react";
import { BookOpen, Sparkles, AlertCircle, ArrowRight } from "lucide-react";
import { signInWithGoogle } from "@/lib/firebase";

export interface LoginScreenProps {
  onDemoLogin?: () => void;
}

export const LoginScreen: React.FC<LoginScreenProps> = ({ onDemoLogin }) => {
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleGoogleSignIn = async () => {
    setIsLoading(true);
    setErrorMsg(null);
    try {
      await signInWithGoogle();
    } catch (err: any) {
      console.error("Google login failed", err);
      if (err.code === "auth/unauthorized-domain") {
        setErrorMsg("Firebase Console üzerinde bu etki alanı (localhost) yetkilendirilmemiş.");
      } else if (err.code === "auth/invalid-api-key" || err.code === "auth/api-key-not-valid.-please-pass-a-valid-api-key.") {
        setErrorMsg(".env.local dosyasındaki Firebase API Anahtarı henüz tanımlanmamış.");
      } else if (err.code === "auth/popup-closed-by-user") {
        setErrorMsg("Giriş penceresi kapatıldı.");
      } else {
        setErrorMsg(err.message || "Giriş yapılırken bir hata oluştu.");
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center p-4 relative overflow-hidden selection:bg-rose-500 selection:text-white">
      {/* Background Decorative Glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-tr from-emerald-500/20 via-teal-500/10 to-indigo-500/20 blur-3xl rounded-full pointer-events-none" />

      {/* Main Login Card */}
      <div className="relative z-10 w-full max-w-md bg-slate-900/90 backdrop-blur-xl border border-slate-800 rounded-3xl p-8 shadow-2xl shadow-slate-950/80 flex flex-col items-center text-center">
        {/* Brand Icon */}
        <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-emerald-500 via-teal-400 to-cyan-500 p-0.5 shadow-xl shadow-emerald-500/20 mb-6">
          <div className="w-full h-full bg-slate-950 rounded-[14px] flex items-center justify-center">
            <BookOpen className="w-8 h-8 text-emerald-400" />
          </div>
        </div>

        {/* Title */}
        <h1 className="text-2xl font-bold tracking-tight text-white mb-2 flex items-center gap-2">
          Çizgili Not Defteri
          <Sparkles className="w-4 h-4 text-emerald-400 animate-pulse" />
        </h1>
        <p className="text-sm text-slate-400 mb-8 max-w-xs leading-relaxed">
          Gerçekçi dijital not defterinize erişmek ve notlarınızı güvenle saklamak için giriş yapın.
        </p>

        {/* Error Alert if any */}
        {errorMsg && (
          <div className="w-full mb-6 p-3.5 rounded-xl bg-rose-950/60 border border-rose-800/80 text-rose-300 text-xs flex items-start gap-2.5 text-left">
            <AlertCircle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
            <div className="flex-1">
              <p className="font-semibold">{errorMsg}</p>
              {onDemoLogin && (
                <p className="mt-1 text-[11px] text-rose-400">
                  Firebase ayarlarını yapana kadar &quot;Hızlı Demo Girişi&quot; butonunu kullanabilirsiniz.
                </p>
              )}
            </div>
          </div>
        )}

        {/* Google Sign In Button */}
        <button
          id="google-signin-btn"
          type="button"
          onClick={handleGoogleSignIn}
          disabled={isLoading}
          className="w-full flex items-center justify-center gap-3 bg-white hover:bg-slate-100 active:bg-slate-200 text-slate-900 font-semibold py-3.5 px-6 rounded-2xl shadow-lg transition-all hover:scale-[1.02] active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed group cursor-pointer"
        >
          {isLoading ? (
            <div className="w-5 h-5 border-2 border-slate-400 border-t-slate-800 rounded-full animate-spin" />
          ) : (
            <>
              {/* Official Google SVG Icon */}
              <svg className="w-5 h-5 shrink-0" viewBox="0 0 24 24">
                <path
                  fill="#4285F4"
                  d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                />
                <path
                  fill="#34A853"
                  d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                />
                <path
                  fill="#FBBC05"
                  d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
                />
                <path
                  fill="#EA4335"
                  d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
                />
              </svg>
              <span>Google ile Giriş Yap</span>
            </>
          )}
        </button>

        {/* Demo Fallback Option */}
        {onDemoLogin && (
          <button
            type="button"
            onClick={onDemoLogin}
            className="mt-4 text-xs font-medium text-slate-400 hover:text-emerald-400 flex items-center gap-1 transition-colors py-2"
          >
            <span>Hızlı Demo Girişi ile İncele</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        )}

        {/* Footer Note */}
        <p className="mt-8 text-[11px] text-slate-500">
          Firebase Authentication altyapısı ile korunan güvenli oturum.
        </p>
      </div>
    </div>
  );
};
