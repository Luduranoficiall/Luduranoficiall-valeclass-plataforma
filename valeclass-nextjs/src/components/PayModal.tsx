"use client";

import { useEffect, useState } from "react";
import { CheckCircle2, X } from "lucide-react";
import { BOOST_PLANS } from "@/data/mockAds";
import { AdItem, CheckoutMethod } from "@/types/ad";
import { formatBRL } from "@/utils/format";

interface PayModalProps {
  open: boolean;
  ads: AdItem[];
  preselectedAdId: number | null;
  onClose: () => void;
  onActivateFeatured: (adId: number) => void;
}

export function PayModal({
  open,
  ads,
  preselectedAdId,
  onClose,
  onActivateFeatured,
}: PayModalProps) {
  const [selectedAdId, setSelectedAdId] = useState<number>(ads[0]?.id || 1);
  const [planId, setPlanId] = useState(BOOST_PLANS[0].id);
  const [method, setMethod] = useState<CheckoutMethod | null>(null);
  const [countdown, setCountdown] = useState<number | null>(null);

  useEffect(() => {
    if (preselectedAdId) setSelectedAdId(preselectedAdId);
    else if (ads[0]) setSelectedAdId(ads[0].id);
    setMethod(null);
    setCountdown(null);
  }, [open, preselectedAdId, ads]);

  useEffect(() => {
    if (countdown === null) return;
    if (countdown <= 0) {
      onActivateFeatured(selectedAdId);
      onClose();
      return;
    }
    const timer = setTimeout(() => setCountdown((c) => (c !== null ? c - 1 : null)), 1000);
    return () => clearTimeout(timer);
  }, [countdown, selectedAdId, onActivateFeatured, onClose]);

  if (!open) return null;

  const plan = BOOST_PLANS.find((p) => p.id === planId) || BOOST_PLANS[0];

  return (
    <div
      onClick={(e) => e.target === e.currentTarget && onClose()}
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-sm"
    >
      <div className="w-full max-w-lg rounded-2xl border border-slate-200 bg-white p-5 shadow-2xl dark:border-slate-800 dark:bg-slate-900">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-extrabold">Pague sua conta aqui</h2>
          <button
            onClick={onClose}
            className="rounded-lg border border-slate-200 p-1.5 dark:border-slate-700"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
          Selecione o anúncio e o plano de destaque. Após o pagamento, o sistema redireciona e ativa o selo automaticamente.
        </p>

        <div className="mt-4 grid gap-3">
          <div>
            <label className="mb-1 block text-xs font-bold text-slate-500">
              Qual anúncio você quer destacar?
            </label>
            <select
              value={selectedAdId}
              onChange={(e) => setSelectedAdId(Number(e.target.value))}
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-800"
            >
              {ads.map((a) => (
                <option key={a.id} value={a.id}>
                  {a.title} ({formatBRL(a.price)})
                </option>
              ))}
            </select>
          </div>

          <div className="grid gap-2">
            {BOOST_PLANS.map((p) => (
              <button
                key={p.id}
                onClick={() => setPlanId(p.id)}
                className={`flex items-center justify-between rounded-xl border p-3 text-left transition ${
                  planId === p.id
                    ? "border-2 border-emerald-600 bg-emerald-50/70 dark:bg-emerald-950/30"
                    : "border-slate-200 bg-slate-50 dark:border-slate-700 dark:bg-slate-800"
                }`}
              >
                <div>
                  <div className="text-sm font-bold">{p.name}</div>
                  <div className="text-xs text-slate-500 dark:text-slate-400">
                    {p.subtitle}
                  </div>
                </div>
                <strong className="text-sm font-black">
                  R$ {p.price.toFixed(2).replace(".", ",")}
                </strong>
              </button>
            ))}
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-bold text-slate-500">
              Forma de Pagamento
            </label>
            <div className="grid grid-cols-3 gap-2">
              {(["PIX", "Cartão", "Boleto"] as CheckoutMethod[]).map((m) => (
                <button
                  key={m}
                  onClick={() => {
                    setMethod(m);
                    setCountdown(null);
                  }}
                  className={`rounded-xl px-3 py-2 text-xs font-bold transition ${
                    m === "PIX"
                      ? "bg-emerald-600 text-white hover:bg-emerald-700"
                      : "border border-slate-200 hover:bg-slate-100 dark:border-slate-700 dark:hover:bg-slate-800"
                  }`}
                >
                  {m}
                </button>
              ))}
            </div>
          </div>

          {method && (
            <div className="rounded-xl border border-dashed border-emerald-600 bg-emerald-50/50 p-4 text-center dark:bg-emerald-950/20">
              {countdown === null ? (
                <div className="grid gap-2">
                  <strong className="text-sm">
                    Checkout {method} • {plan.name} (R${" "}
                    {plan.price.toFixed(2).replace(".", ",")})
                  </strong>
                  <span className="text-xs text-slate-500 dark:text-slate-400">
                    Simulação de webhook Mercado Pago / Asaas:
                  </span>
                  <button
                    onClick={() => setCountdown(3)}
                    className="mx-auto rounded-xl bg-emerald-600 px-4 py-2 text-xs font-bold text-white hover:bg-emerald-700"
                  >
                    Confirmar Pagamento Agora
                  </button>
                </div>
              ) : (
                <div className="flex flex-col items-center gap-1.5 text-emerald-700 dark:text-emerald-400">
                  <CheckCircle2 className="h-6 w-6" />
                  <strong className="text-sm">
                    Pagamento via {method} aprovado!
                  </strong>
                  <span className="text-xs">
                    Ativando selo DESTAQUE e redirecionando em {countdown}s...
                  </span>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
