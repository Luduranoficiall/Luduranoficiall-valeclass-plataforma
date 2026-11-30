"use client";

import { useEffect, useMemo, useState } from "react";
import { Search, PlayCircle, Heart, RotateCcw } from "lucide-react";
import { CATEGORIES, DEFAULT_ADS } from "@/data/mockAds";
import { AdItem, SortOption } from "@/types/ad";
import { extractYoutubeId } from "@/utils/format";
import { Header } from "@/components/Header";
import { AdCard } from "@/components/AdCard";
import { AdDetailModal } from "@/components/AdDetailModal";
import { NewAdModal } from "@/components/NewAdModal";
import { PayModal } from "@/components/PayModal";

const STORAGE_KEY = "valeclass_nextjs_ads_v1";
const FAV_KEY = "valeclass_nextjs_favs_v1";

export default function HomePage() {
  const [ads, setAds] = useState<AdItem[]>(DEFAULT_ADS);
  const [favs, setFavs] = useState<number[]>([]);
  const [dark, setDark] = useState(false);

  const [q, setQ] = useState("");
  const [uf, setUf] = useState("");
  const [activeCat, setActiveCat] = useState<string>("Todos");
  const [sort, setSort] = useState<SortOption>("featured");
  const [onlyVideo, setOnlyVideo] = useState(false);
  const [onlyFav, setOnlyFav] = useState(false);

  const [detailAd, setDetailAd] = useState<AdItem | null>(null);
  const [newAdOpen, setNewAdOpen] = useState(false);
  const [payOpen, setPayOpen] = useState(false);
  const [payPreselectId, setPayPreselectId] = useState<number | null>(null);
  const [toast, setToast] = useState("");

  useEffect(() => {
    try {
      const savedAds = localStorage.getItem(STORAGE_KEY);
      const savedFavs = localStorage.getItem(FAV_KEY);
      if (savedAds) setAds(JSON.parse(savedAds));
      if (savedFavs) setFavs(JSON.parse(savedFavs));
    } catch {
      // ignore storage errors
    }
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
  }, [dark]);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(""), 3500);
  };

  const persistAds = (next: AdItem[]) => {
    setAds(next);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // ignore
    }
  };

  const toggleFav = (id: number) => {
    const next = favs.includes(id) ? favs.filter((x) => x !== id) : [...favs, id];
    setFavs(next);
    try {
      localStorage.setItem(FAV_KEY, JSON.stringify(next));
    } catch {
      // ignore
    }
  };

  const handleOpenDetail = (ad: AdItem) => {
    const updated = ads.map((item) =>
      item.id === ad.id ? { ...item, views: item.views + 1 } : item
    );
    persistAds(updated);
    setDetailAd({ ...ad, views: ad.views + 1 });
  };

  const handlePublish = (newAd: AdItem) => {
    persistAds([newAd, ...ads]);
    showToast("Anúncio publicado com sucesso!");
  };

  const handleActivateFeatured = (adId: number) => {
    persistAds(
      ads.map((a) => (a.id === adId ? { ...a, featured: true } : a))
    );
    showToast("Selo DESTAQUE ativado automaticamente!");
  };

  const resetFilters = () => {
    setQ("");
    setUf("");
    setActiveCat("Todos");
    setSort("featured");
    setOnlyVideo(false);
    setOnlyFav(false);
  };

  const resetDemo = () => {
    persistAds(DEFAULT_ADS);
    setFavs([]);
    try {
      localStorage.removeItem(FAV_KEY);
    } catch {
      // ignore
    }
    resetFilters();
    showToast("Demonstração restaurada!");
  };

  const filtered = useMemo(() => {
    const term = q.trim().toLowerCase();
    return ads
      .filter((a) => {
        const matchCat = activeCat === "Todos" || a.cat === activeCat;
        const matchUf = !uf || a.uf === uf;
        const matchQ =
          !term ||
          a.title.toLowerCase().includes(term) ||
          a.city.toLowerCase().includes(term) ||
          a.cat.toLowerCase().includes(term);
        const matchVid = !onlyVideo || Boolean(extractYoutubeId(a.yt));
        const matchFav = !onlyFav || favs.includes(a.id);
        return matchCat && matchUf && matchQ && matchVid && matchFav;
      })
      .sort((a, b) => {
        if (sort === "featured")
          return (b.featured ? 1 : 0) - (a.featured ? 1 : 0) || b.id - a.id;
        if (sort === "recent") return b.id - a.id;
        if (sort === "price_asc")
          return (a.price || 99999999) - (b.price || 99999999);
        if (sort === "price_desc") return (b.price || 0) - (a.price || 0);
        return 0;
      });
  }, [ads, q, uf, activeCat, sort, onlyVideo, onlyFav, favs]);

  return (
    <div className="min-h-screen flex flex-col">
      <Header
        dark={dark}
        onToggleDark={() => setDark((d) => !d)}
        onResetFilters={resetFilters}
        onOpenPay={() => {
          setPayPreselectId(null);
          setPayOpen(true);
        }}
        onOpenNewAd={() => setNewAdOpen(true)}
      />

      <section className="border-b border-white/10 bg-gradient-to-br from-slate-900 to-slate-800 px-4 py-6 text-white">
        <div className="mx-auto max-w-6xl">
          <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
            <div>
              <h1 className="text-2xl font-extrabold">
                Classificados Rápidos em Todo o Brasil
              </h1>
              <p className="mt-1 text-xs text-slate-300">
                Compre, venda, anuncie serviços ou vagas com contato direto no WhatsApp e vídeo opcional.
              </p>
            </div>
            <div className="flex flex-wrap gap-2 text-[11px] text-slate-300">
              <span className="rounded-full border border-white/15 bg-white/10 px-3 py-1">
                WhatsApp Direto
              </span>
              <span className="rounded-full border border-white/15 bg-white/10 px-3 py-1">
                PIX / Cartão / Boleto
              </span>
              <span className="rounded-full border border-white/15 bg-white/10 px-3 py-1">
                Vídeo YouTube Integrado
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-2.5 rounded-2xl bg-white p-2.5 text-slate-900 shadow-xl sm:grid-cols-2 lg:grid-cols-[1fr_200px_180px_auto] dark:bg-slate-900 dark:text-white">
            <div className="relative flex items-center sm:col-span-2 lg:col-span-1">
              <Search className="pointer-events-none absolute left-3 h-4 w-4 text-slate-400" />
              <input
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="O que você procura? (ex: Corolla, apartamento, betoneira...)"
                className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 pl-9 pr-3 text-sm outline-none focus:border-blue-500 dark:border-slate-700 dark:bg-slate-800"
              />
            </div>

            <select
              value={uf}
              onChange={(e) => setUf(e.target.value)}
              className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm outline-none dark:border-slate-700 dark:bg-slate-800"
            >
              <option value="">Todos os Estados (Brasil)</option>
              <option value="BA">Bahia (BA)</option>
              <option value="SP">São Paulo (SP)</option>
              <option value="RJ">Rio de Janeiro (RJ)</option>
              <option value="MG">Minas Gerais (MG)</option>
            </select>

            <select
              value={sort}
              onChange={(e) => setSort(e.target.value as SortOption)}
              className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm outline-none dark:border-slate-700 dark:bg-slate-800"
            >
              <option value="featured">Destaques Primeiro</option>
              <option value="recent">Mais Recentes</option>
              <option value="price_asc">Menor Preço</option>
              <option value="price_desc">Maior Preço</option>
            </select>

            <button
              onClick={() => {}}
              className="rounded-xl bg-amber-500 px-5 py-2.5 text-sm font-extrabold text-slate-950 hover:bg-amber-400"
            >
              Buscar
            </button>
          </div>
        </div>
      </section>

      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-6">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((c) => (
              <button
                key={c}
                onClick={() => setActiveCat(c)}
                className={`rounded-full border px-3.5 py-1.5 text-xs font-bold transition ${
                  activeCat === c
                    ? "border-blue-600 bg-blue-600 text-white"
                    : "border-slate-200 bg-white text-slate-600 hover:border-blue-500 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300"
                }`}
              >
                {c}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => setOnlyVideo((v) => !v)}
              className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-bold ${
                onlyVideo
                  ? "border-blue-600 bg-blue-600/10 text-blue-600"
                  : "border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900"
              }`}
            >
              <PlayCircle className="h-3.5 w-3.5" /> Com Vídeo
            </button>

            <button
              onClick={() => setOnlyFav((v) => !v)}
              className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-bold ${
                onlyFav
                  ? "border-blue-600 bg-blue-600/10 text-blue-600"
                  : "border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900"
              }`}
            >
              <Heart className="h-3.5 w-3.5" /> Favoritos ({favs.length})
            </button>

            <button
              onClick={resetDemo}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-bold dark:border-slate-800 dark:bg-slate-900"
            >
              <RotateCcw className="h-3.5 w-3.5" /> Resetar Demo
            </button>
          </div>
        </div>

        <div className="mb-4 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
          <span>{filtered.length} anúncio(s) encontrado(s)</span>
          <span>
            Clique em qualquer anúncio para abrir detalhes, vídeo e opções de destaque.
          </span>
        </div>

        {filtered.length === 0 ? (
          <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center dark:border-slate-800 dark:bg-slate-900">
            <p className="font-bold">
              Nenhum anúncio encontrado com esses filtros.
            </p>
            <button
              onClick={resetFilters}
              className="mt-3 rounded-xl bg-amber-500 px-4 py-2 text-xs font-extrabold text-slate-950"
            >
              Limpar Filtros
            </button>
          </div>
        ) : (
          <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((ad) => (
              <AdCard
                key={ad.id}
                ad={ad}
                isFav={favs.includes(ad.id)}
                onOpenDetail={handleOpenDetail}
                onToggleFav={toggleFav}
                onBoost={(id) => {
                  setPayPreselectId(id);
                  setPayOpen(true);
                }}
              />
            ))}
          </section>
        )}
      </main>

      <footer className="border-t border-slate-200 bg-white px-4 py-6 text-center text-xs text-slate-500 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400">
        <strong>ValeClass</strong> • Protótipo Next.js 16 + TypeScript | Engenharia:{" "}
        <a
          href="https://www.luduranoficiall.com"
          target="_blank"
          rel="noopener noreferrer"
          className="font-bold underline"
        >
          Luduranoficiall
        </a>
      </footer>

      {toast && (
        <div className="fixed bottom-5 right-5 z-50 rounded-xl border-l-4 border-emerald-500 bg-slate-900 px-4 py-3 text-xs font-bold text-white shadow-xl">
          {toast}
        </div>
      )}

      <AdDetailModal
        ad={detailAd}
        onClose={() => setDetailAd(null)}
        onBoost={(id) => {
          setPayPreselectId(id);
          setPayOpen(true);
        }}
      />

      <NewAdModal
        open={newAdOpen}
        onClose={() => setNewAdOpen(false)}
        onPublish={handlePublish}
      />

      <PayModal
        open={payOpen}
        ads={ads}
        preselectedAdId={payPreselectId}
        onClose={() => setPayOpen(false)}
        onActivateFeatured={handleActivateFeatured}
      />
    </div>
  );
}
