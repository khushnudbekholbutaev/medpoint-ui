"use client";

import Link from "next/link";
import { Heart, ShoppingCart } from "lucide-react";
import { fallbackImage, imageUrl } from "@/lib/config";
import { formatPrice, MedicationStatus, PrescriptionType } from "@/lib/format";
import { useI18n } from "@/lib/i18n";
import { useCartActions, useFavorites } from "@/lib/shop";

export default function MedicationCard({ med }) {
  const { t, lang } = useI18n();
  const cart = useCartActions();
  const favorites = useFavorites();
  const fav = favorites.isFavorite(med.id);
  const available = med.status === MedicationStatus.Active && med.quantity > 0;

  return (
    <div className="group relative flex flex-col overflow-hidden rounded-2xl border border-slate-100 bg-white transition hover:-translate-y-0.5 hover:shadow-lg hover:shadow-slate-200/60">
      <button
        onClick={() => favorites.toggle(med.id)}
        className={`absolute right-3 top-3 z-10 rounded-full bg-white/90 p-2 shadow-sm transition hover:scale-110 ${fav ? "text-red-500" : "text-slate-400 hover:text-red-500"}`}
        aria-label={fav ? t("med.removeFavorite") : t("med.addFavorite")}
        title={fav ? t("med.removeFavorite") : t("med.addFavorite")}
      >
        <Heart size={18} fill={fav ? "currentColor" : "none"} />
      </button>

      <Link href={`/medications/${med.id}`} className="block">
        <div className="relative aspect-square bg-slate-50">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img onError={fallbackImage} src={imageUrl(med.imageUrl)} alt={med.medicationName} className="h-full w-full object-contain p-6 transition group-hover:scale-105" loading="lazy" />
          {med.type === PrescriptionType.Prescription && (
            <span className="absolute left-3 top-3 rounded-full bg-amber-100 px-2.5 py-0.5 text-[11px] font-semibold text-amber-800">Rx</span>
          )}
        </div>
      </Link>

      <div className="flex flex-1 flex-col p-4">
        <p className="text-xs text-slate-400">{med.producer}</p>
        <Link href={`/medications/${med.id}`} className="mt-0.5 line-clamp-2 font-semibold text-slate-900 hover:text-emerald-700">
          {med.medicationName}
        </Link>
        <div className="mt-auto flex items-center justify-between gap-2 pt-4">
          <span className="text-sm font-bold text-slate-900 sm:text-lg">{formatPrice(med.price, lang)}</span>
          {available ? (
            <button
              onClick={() => cart.add(med.id)}
              disabled={cart.adding === med.id}
              className="flex h-9 w-9 shrink-0 items-center sm:h-10 sm:w-10 justify-center rounded-xl bg-emerald-600 text-white transition hover:bg-emerald-700 disabled:opacity-60"
              aria-label={t("med.addToCart")}
              title={t("med.addToCart")}
            >
              <ShoppingCart size={18} />
            </button>
          ) : (
            <span className="text-xs font-medium text-slate-400">
              {med.status === MedicationStatus.Inactive ? t("med.inactive") : t("med.outOfStock")}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}

export function MedicationGrid({ items }) {
  return (
    <div className="grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3 lg:grid-cols-4">
      {items.map((m) => (
        <MedicationCard key={m.id} med={m} />
      ))}
    </div>
  );
}
