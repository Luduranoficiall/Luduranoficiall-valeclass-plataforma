"use client";

import { MessageCircle, ShieldCheck, Sparkles, X } from "lucide-react";
import { AdItem } from "@/types/ad";
import { extractYoutubeId, formatBRL } from "@/utils/format";

interface AdDetailModalProps {
  ad: AdItem | null;
  onClose: () => void;
  onBoost: (id: number) => void;
}

export function AdDetailModal({ ad, onClose, onBoost }: AdDetailModalProps) {
  if (!ad) return null;

  const ytId = extractYoutubeId(ad.yt);
  const waMsg = encodeURIComponent(
    `Olá! Tenho interesse no anúncio "${ad.title}" (${formatBRL(ad.price)}) no ValeClass.`
  );

  return (
    <div
      onClick={(e) => e.target === e.currentTarget && onClose()}
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-sm"
    >
      <div className="max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-slate-200 bg-white p-5 shadow-2xl dark:border-slate-800 dark:bg-slate-900">
        <div className="flex items-start justify-between gap-3">
          <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">
            {ad.title}
          </h2>
          <button
            onClick={onClose}
            className="rounded-lg border border-slate-200 p-1.5 text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-4 overflow-hidden rounded-xl">
          {ad.photo ? (
            <img
              src={ad.photo}
              alt={ad.title}
              className="max-h-64 w-full object-cover"
            />
          ) : (
            <div
              className={`flex h-40 w-full items-center justify-center bg-gradient-to-br ${ad.gradient} text-sm font-bold text-white`}
            >
              {ad.badgeLabel}
            </div>
          )}
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
          <span className="text-2xl font-black text-blue-600 dark:text-blue-400">
            {formatBRL(ad.price)}
          </span>
          {ad.featured && (
            <span className="rounded-full bg-amber-500 px-3 py-1 text-xs font-extrabold text-slate-950">
              DESTAQUE OURO
            </span>
          )}
        </div>

        <div className="mt-2 flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
          <span className="inline-flex items-center gap-1 font-semibold text-emerald-600 dark:text-emerald-400">
            <ShieldCheck className="h-3.5 w-3.5" /> {ad.seller}
          </span>
          <span>•</span>
          <span>
            {ad.city} - {ad.uf}
          </span>
          <span>•</span>
          <span>{ad.views} visualizações</span>
        </div>

        <p className="mt-3 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          {ad.desc}
        </p>

        {ytId && (
          <div className="mt-4">
            <div className="mb-1.5 text-xs font-bold text-slate-500 dark:text-slate-400">
              Vídeo do Anunciante (YouTube):
            </div>
            <iframe
              className="aspect-video w-full rounded-xl bg-black"
              src={`https://www.youtube.com/embed/${ytId}`}
              allowFullScreen
              title={ad.title}
            />
          </div>
        )}

        <div className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
          <a
            href={`https://wa.me/${ad.wa}?text=${waMsg}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-bold text-white transition hover:bg-emerald-700"
          >
            <MessageCircle className="h-4 w-4" />
            Chamar no WhatsApp
          </a>
          <button
            onClick={() => {
              onClose();
              onBoost(ad.id);
            }}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-amber-500 px-4 py-2.5 text-sm font-extrabold text-slate-950 transition hover:bg-amber-400"
          >
            <Sparkles className="h-4 w-4" />
            Impulsionar Este Anúncio
          </button>
        </div>
      </div>
    </div>
  );
}
