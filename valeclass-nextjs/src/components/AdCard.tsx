"use client";

import { Heart, Image as ImageIcon, MessageCircle, Play, Sparkles } from "lucide-react";
import { AdItem } from "@/types/ad";
import { extractYoutubeId, formatBRL } from "@/utils/format";

interface AdCardProps {
  ad: AdItem;
  isFav: boolean;
  onOpenDetail: (ad: AdItem) => void;
  onToggleFav: (id: number) => void;
  onBoost: (id: number) => void;
}

export function AdCard({
  ad,
  isFav,
  onOpenDetail,
  onToggleFav,
  onBoost,
}: AdCardProps) {
  const hasVideo = Boolean(extractYoutubeId(ad.yt));
  const waMsg = encodeURIComponent(
    `Olá! Vi o anúncio "${ad.title}" (${formatBRL(ad.price)}) no ValeClass e tenho interesse.`
  );

  return (
    <article
      onClick={() => onOpenDetail(ad)}
      className={`group flex cursor-pointer flex-col justify-between overflow-hidden rounded-2xl bg-white shadow-sm transition hover:-translate-y-1 dark:bg-slate-900 ${
        ad.featured
          ? "border-2 border-amber-500 shadow-amber-500/10"
          : "border border-slate-200 hover:border-blue-500 dark:border-slate-800"
      }`}
    >
      <div>
        <div className="relative flex h-44 items-center justify-center overflow-hidden bg-slate-800">
          {ad.photo ? (
            <img
              src={ad.photo}
              alt={ad.title}
              className="h-full w-full object-cover"
            />
          ) : (
            <div
              className={`flex h-full w-full flex-col items-center justify-center gap-1.5 bg-gradient-to-br ${ad.gradient} px-3 text-center text-white`}
            >
              <ImageIcon className="h-8 w-8 opacity-85" />
              <span className="text-[11px] font-bold tracking-wide opacity-95">
                {ad.badgeLabel}
              </span>
            </div>
          )}

          <div className="pointer-events-none absolute left-2.5 right-2.5 top-2.5 flex items-start justify-between">
            <div>
              {ad.featured && (
                <span className="rounded-full bg-amber-500 px-2.5 py-1 text-[10px] font-extrabold tracking-wide text-slate-950 shadow">
                  DESTAQUE
                </span>
              )}
            </div>
            {hasVideo && (
              <span className="inline-flex items-center gap-1 rounded-full bg-slate-950/85 px-2.5 py-1 text-[10px] font-bold text-white">
                <Play className="h-2.5 w-2.5 fill-current" /> VÍDEO
              </span>
            )}
          </div>

          <button
            onClick={(e) => {
              e.stopPropagation();
              onToggleFav(ad.id);
            }}
            title="Salvar favorito"
            className={`absolute bottom-2.5 right-2.5 flex h-8 w-8 items-center justify-center rounded-full text-white transition ${
              isFav ? "bg-red-600" : "bg-slate-950/75 hover:bg-slate-900"
            }`}
          >
            <Heart className={`h-4 w-4 ${isFav ? "fill-current" : ""}`} />
          </button>
        </div>

        <div className="p-4">
          <div className="text-[11px] font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400">
            {ad.cat}
          </div>
          <h3 className="mt-1 line-clamp-2 text-sm font-bold leading-snug text-slate-900 dark:text-slate-100">
            {ad.title}
          </h3>
          <div className="mt-2 text-xl font-black text-slate-950 dark:text-white">
            {formatBRL(ad.price)}
          </div>
          <div className="mt-1.5 flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
            <span>
              {ad.city} - {ad.uf}
            </span>
            <span>{ad.views} vis.</span>
          </div>
        </div>
      </div>

      <div
        onClick={(e) => e.stopPropagation()}
        className="grid grid-cols-[1fr_auto] gap-2 px-4 pb-4"
      >
        <a
          href={`https://wa.me/${ad.wa}?text=${waMsg}`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-emerald-600 px-3 py-2 text-xs font-bold text-white transition hover:bg-emerald-700"
        >
          <MessageCircle className="h-3.5 w-3.5" />
          WhatsApp
        </a>
        <button
          onClick={() => onBoost(ad.id)}
          className="inline-flex items-center justify-center gap-1 rounded-xl border border-slate-200 px-3 py-2 text-xs font-bold text-slate-700 transition hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
        >
          <Sparkles className="h-3.5 w-3.5 text-amber-500" />
          Destacar
        </button>
      </div>
    </article>
  );
}
