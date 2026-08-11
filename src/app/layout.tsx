import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Çizgili Not Defteri - Gerçekçi Dijital Not Defteri",
  description: "Next.js ve Tailwind CSS ile geliştirilmiş, PDF indirme destekli gerçekçi çizgili not defteri uygulaması.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr">
      <body className="antialiased bg-slate-950 text-slate-100 selection:bg-emerald-500 selection:text-white">
        {children}
      </body>
    </html>
  );
}
