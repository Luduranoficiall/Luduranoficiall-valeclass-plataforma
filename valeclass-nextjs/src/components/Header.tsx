"use client";

import { Home, Moon, Sun, CreditCard, PlusCircle } from "lucide-react";

interface HeaderProps {
  dark: boolean;
  onToggleDark: () => void;
  onResetFilters: () => void;
  onOpenPay: () => void;
  onOpenNewAd: () => void;
}

export function Header({
  dark,
  onToggleDark,
  onResetFilters,
  onOpenPay,
  onOpenNewAd,
}: HeaderProps) {
  return (
    <header className="sticky top-0 z-30 border-b border-white/10 bg-slate-900 text-white">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3">
        <button
          onClick={onResetFilters}
          className="flex items-center gap-2.5 text-left"
        >
          <Home className="h-6 w-6 text-amber-400" />
          <span className="text-xl font-black tracking-tight">VALECLASS</span>
          <span className="rounded-full bg-amber-500 px-2.5 py-0.5 text-[10px] font-extrabold tracking-wider text-slate-950">
            NEXT.JS 16
          </span>
        </button>

        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={onToggleDark}
            className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/10 px-3 py-2 text-xs font-bold text-white transition hover:bg-white/20"
          >
            {dark ? <Sun className="h-3.5 w-3.5" /> : <Moon className="h-3.5 w-3.5" />}
            {dark ? "Modo Claro" : "Modo Escuro"}
          </button>

          <button
            onClick={onOpenPay}
            className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-3.5 py-2 text-xs font-bold text-white transition hover:bg-emerald-700"
          >
            <CreditCard className="h-3.5 w-3.5" />
            Pague sua conta aqui
          </button>

          <button
            onClick={onOpenNewAd}
            className="inline-flex items-center gap-1.5 rounded-xl bg-amber-500 px-3.5 py-2 text-xs font-extrabold text-slate-950 transition hover:bg-amber-400"
          >
            <PlusCircle className="h-3.5 w-3.5" />
            Anunciar Grátis
          </button>
        </div>
      </div>
    </header>
  );
}
