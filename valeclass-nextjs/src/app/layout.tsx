import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ValeClass • Classificados & Marketplace Nacional",
  description:
    "Plataforma moderna de classificados em todo o Brasil com WhatsApp direto, vídeo YouTube e destaque instantâneo.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body className="bg-slate-100 text-slate-900 antialiased dark:bg-slate-950 dark:text-slate-100">
        {children}
      </body>
    </html>
  );
}
