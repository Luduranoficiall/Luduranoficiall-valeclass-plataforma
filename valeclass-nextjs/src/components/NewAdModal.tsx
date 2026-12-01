"use client";

import { useState, ChangeEvent } from "react";
import { ImagePlus, X } from "lucide-react";
import { AdCategory, AdItem } from "@/types/ad";

interface NewAdModalProps {
  open: boolean;
  onClose: () => void;
  onPublish: (ad: AdItem) => void;
}

export function NewAdModal({ open, onClose, onPublish }: NewAdModalProps) {
  const [title, setTitle] = useState("");
  const [cat, setCat] = useState<AdCategory>("Compra e Venda");
  const [price, setPrice] = useState("");
  const [uf, setUf] = useState("BA");
  const [city, setCity] = useState("Salvador");
  const [wa, setWa] = useState("5571999990000");
  const [yt, setYt] = useState("");
  const [desc, setDesc] = useState("");
  const [photo, setPhoto] = useState("");
  const [photoName, setPhotoName] = useState("");

  if (!open) return null;

  const handlePhoto = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setPhotoName(file.name);
    const reader = new FileReader();
    reader.onload = (ev) => {
      if (typeof ev.target?.result === "string") setPhoto(ev.target.result);
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = () => {
    if (!title.trim()) {
      alert("Informe o título do anúncio.");
      return;
    }
    onPublish({
      id: Date.now(),
      title: title.trim(),
      price: Number(price) || 0,
      cat,
      uf,
      city: city.trim() || "Brasil",
      wa: wa.replace(/\D/g, "") || "5512996262600",
      yt: yt.trim(),
      desc:
        desc.trim() ||
        "Anúncio publicado diretamente pelo portal ValeClass.",
      photo,
      featured: false,
      views: 1,
      seller: "Anunciante Novo • WhatsApp Verificado",
      gradient: "from-blue-600 to-blue-950",
      badgeLabel: "NOVO ANÚNCIO",
    });
    setTitle("");
    setPrice("");
    setYt("");
    setDesc("");
    setPhoto("");
    setPhotoName("");
    onClose();
  };

  return (
    <div
      onClick={(e) => e.target === e.currentTarget && onClose()}
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-sm"
    >
      <div className="max-h-[92vh] w-full max-w-lg overflow-y-auto rounded-2xl border border-slate-200 bg-white p-5 shadow-2xl dark:border-slate-800 dark:bg-slate-900">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-extrabold">Publicar Novo Anúncio</h2>
          <button
            onClick={onClose}
            className="rounded-lg border border-slate-200 p-1.5 dark:border-slate-700"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-4 grid gap-3">
          <div>
            <label className="mb-1 block text-xs font-bold text-slate-500">
              Título do Anúncio *
            </label>
            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Ex: Honda Civic Touring 2022 Completo"
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-800"
            />
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-bold text-slate-500">
                Categoria
              </label>
              <select
                value={cat}
                onChange={(e) => setCat(e.target.value as AdCategory)}
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-800"
              >
                <option>Compra e Venda</option>
                <option>Veículos</option>
                <option>Imóveis</option>
                <option>Serviços</option>
                <option>Empregos</option>
              </select>
            </div>
            <div>
              <label className="mb-1 block text-xs font-bold text-slate-500">
                Valor (R$)
              </label>
              <input
                type="number"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                placeholder="Ex: 89900 (0 = A combinar)"
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-800"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-bold text-slate-500">
                Estado (UF)
              </label>
              <select
                value={uf}
                onChange={(e) => setUf(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-800"
              >
                <option value="BA">BA</option>
                <option value="SP">SP</option>
                <option value="RJ">RJ</option>
                <option value="MG">MG</option>
              </select>
            </div>
            <div>
              <label className="mb-1 block text-xs font-bold text-slate-500">
                Cidade
              </label>
              <input
                value={city}
                onChange={(e) => setCity(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-800"
              />
            </div>
          </div>

          <div>
            <label className="mb-1 block text-xs font-bold text-slate-500">
              WhatsApp (DDD + Número)
            </label>
            <input
              value={wa}
              onChange={(e) => setWa(e.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-800"
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-bold text-slate-500">
              Foto do Anúncio (Galeria ou Câmera)
            </label>
            <label
              htmlFor="valeclass-photo-input"
              className="flex cursor-pointer items-center justify-center gap-2 rounded-xl border-2 border-dashed border-blue-500/60 bg-blue-50/60 px-4 py-3 text-xs font-bold text-blue-700 transition hover:bg-blue-100/70 dark:bg-blue-950/30 dark:text-blue-300"
            >
              <ImagePlus className="h-4 w-4" />
              {photoName ? `Foto selecionada: ${photoName}` : "Toque aqui para escolher foto da galeria"}
            </label>
            <input
              id="valeclass-photo-input"
              type="file"
              accept="image/*"
              onChange={handlePhoto}
              className="sr-only"
            />
            {photo && (
              <div className="mt-2 overflow-hidden rounded-xl border border-slate-200 dark:border-slate-700">
                <img src={photo} alt="Prévia" className="max-h-40 w-full object-cover" />
              </div>
            )}
          </div>

          <div>
            <label className="mb-1 block text-xs font-bold text-slate-500">
              Link do YouTube &quot;Não listado&quot; (Opcional)
            </label>
            <input
              value={yt}
              onChange={(e) => setYt(e.target.value)}
              placeholder="https://www.youtube.com/watch?v=..."
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-800"
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-bold text-slate-500">
              Descrição
            </label>
            <textarea
              rows={3}
              value={desc}
              onChange={(e) => setDesc(e.target.value)}
              placeholder="Descreva estado de conservação, diferenciais e entrega..."
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-800"
            />
          </div>

          <div className="mt-2 flex justify-end gap-2">
            <button
              onClick={onClose}
              className="rounded-xl border border-slate-200 px-4 py-2 text-xs font-bold dark:border-slate-700"
            >
              Cancelar
            </button>
            <button
              onClick={handleSubmit}
              className="rounded-xl bg-amber-500 px-4 py-2 text-xs font-extrabold text-slate-950 hover:bg-amber-400"
            >
              Publicar Agora
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
