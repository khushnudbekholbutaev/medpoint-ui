"use client";

import Link from "next/link";
import { Minus, Plus, Trash2 } from "lucide-react";
import { fallbackImage, imageUrl } from "@/lib/config";
import { formatPrice } from "@/lib/format";
import { useI18n } from "@/lib/i18n";
import { useCart, useCartActions } from "@/lib/shop";
import RequireAuth from "@/components/RequireAuth";
import { Button, EmptyState, ErrorState, Spinner } from "@/components/ui";

export default function CartPage() {
  return (
    <RequireAuth>
      <Cart />
    </RequireAuth>
  );
}

function Cart() {
  const { t, lang } = useI18n();
  const cart = useCart();
  const actions = useCartActions();

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
      <h1 className="text-3xl font-bold tracking-tight text-slate-900">{t("cart.title")}</h1>

      {cart.isLoading ? (
        <Spinner />
      ) : cart.isError ? (
        <ErrorState error={cart.error} onRetry={cart.refetch} />
      ) : cart.items.length === 0 ? (
        <div className="mt-6">
          <EmptyState title={t("cart.empty")} text={t("cart.emptyText")} action={<Button href="/catalog">{t("cart.goCatalog")}</Button>} />
        </div>
      ) : (
        <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_360px]">
          <ul className="divide-y divide-slate-100 rounded-2xl bg-white">
            {cart.items.map((item) => {
              const m = item.medication || {};
              return (
                <li key={item.id} className="flex gap-4 p-4 sm:p-5">
                  <Link href={`/medications/${item.medicationId}`} className="h-20 w-20 shrink-0 overflow-hidden rounded-xl bg-slate-50 sm:h-24 sm:w-24">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img onError={fallbackImage} src={imageUrl(m.imageUrl)} alt={m.medicationName} className="h-full w-full object-contain p-2" />
                  </Link>
                  <div className="flex min-w-0 flex-1 flex-col">
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <Link href={`/medications/${item.medicationId}`} className="font-semibold text-slate-900 hover:text-emerald-700">
                          {m.medicationName}
                        </Link>
                        <p className="text-sm text-slate-500">{m.producer}</p>
                      </div>
                      <button onClick={() => actions.remove(item.id)} className="rounded-lg p-1.5 text-slate-400 hover:bg-red-50 hover:text-red-600" title={t("cart.remove")}>
                        <Trash2 size={18} />
                      </button>
                    </div>
                    <div className="mt-auto flex items-center justify-between pt-3">
                      <div className="flex items-center rounded-xl ring-1 ring-slate-200">
                        <button className="p-2 text-slate-600 hover:text-slate-900" onClick={() => actions.change(item.medicationId, false)} disabled={actions.busy}>
                          <Minus size={16} />
                        </button>
                        <span className="min-w-8 text-center text-sm font-semibold">{item.count}</span>
                        <button
                          className="p-2 text-slate-600 hover:text-slate-900 disabled:opacity-40"
                          onClick={() => actions.change(item.medicationId, true)}
                          disabled={actions.busy || item.count >= m.quantity}
                        >
                          <Plus size={16} />
                        </button>
                      </div>
                      <span className="font-bold text-slate-900">{formatPrice(item.count * Number(m.price || 0), lang)}</span>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>

          <aside className="h-fit rounded-2xl bg-white p-6 lg:sticky lg:top-24">
            <h2 className="text-lg font-semibold text-slate-900">{t("cart.summary")}</h2>
            <dl className="mt-4 space-y-3 text-sm">
              <div className="flex justify-between text-slate-600">
                <dt>
                  {t("cart.items")} ({cart.count})
                </dt>
                <dd>{formatPrice(cart.total, lang)}</dd>
              </div>
              <div className="flex justify-between text-slate-600">
                <dt>{t("cart.delivery")}</dt>
                <dd className="font-medium text-emerald-700">{t("cart.free")}</dd>
              </div>
              <div className="flex justify-between border-t border-slate-100 pt-3 text-base font-bold text-slate-900">
                <dt>{t("common.total")}</dt>
                <dd>{formatPrice(cart.total, lang)}</dd>
              </div>
            </dl>
            <Button href="/checkout" className="mt-6 w-full py-3">
              {t("cart.checkout")}
            </Button>
          </aside>
        </div>
      )}
    </div>
  );
}
