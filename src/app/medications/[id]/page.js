"use client";

import Link from "next/link";
import { use } from "react";
import { useQuery } from "@tanstack/react-query";
import { ArrowLeft, CalendarClock, Factory, Heart, Package, ShoppingCart } from "lucide-react";
import { api } from "@/lib/api";
import { fallbackImage, imageUrl } from "@/lib/config";
import { formatPrice, MedicationStatus, PrescriptionType } from "@/lib/format";
import { useI18n } from "@/lib/i18n";
import { useCart, useCartActions, useFavorites } from "@/lib/shop";
import { MedicationGrid } from "@/components/MedicationCard";
import { Badge, Button, EmptyState, ErrorState, Spinner } from "@/components/ui";

export default function MedicationPage({ params }) {
  const { id } = use(params);
  const { t, lang } = useI18n();
  const med = useQuery({ queryKey: ["medication", id], queryFn: () => api.medication(id) });
  const categories = useQuery({ queryKey: ["categories"], queryFn: api.categories });
  const cart = useCart();
  const cartActions = useCartActions();
  const favorites = useFavorites();

  if (med.isLoading) return <Spinner className="py-32" />;
  if (med.isError) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16">
        {med.error?.status === 404 ? <EmptyState title={t("med.notFound")} action={<Button href="/catalog">{t("cart.goCatalog")}</Button>} /> : <ErrorState error={med.error} onRetry={med.refetch} />}
      </div>
    );
  }

  const m = med.data;
  const category = categories.data?.find((c) => c.id === m.categoryId);
  const related = (category?.medications || []).filter((x) => x.id !== m.id).slice(0, 4);
  const available = m.status === MedicationStatus.Active && m.quantity > 0;
  const inCart = cart.items.find((i) => i.medicationId === m.id);
  const fav = favorites.isFavorite(m.id);

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
      <Link href="/catalog" className="mb-6 inline-flex items-center gap-1 text-sm text-slate-500 hover:text-slate-800">
        <ArrowLeft size={16} /> {t("nav.catalog")}
      </Link>

      <div className="grid gap-8 rounded-3xl bg-white p-5 sm:p-8 md:grid-cols-2">
        <div className="flex aspect-square items-center justify-center rounded-2xl bg-slate-50">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img onError={fallbackImage} src={imageUrl(m.imageUrl)} alt={m.medicationName} className="max-h-full max-w-full object-contain p-8" />
        </div>

        <div className="flex flex-col">
          <div className="flex flex-wrap gap-2">
            {category && (
              <Link href={`/catalog?category=${category.id}`}>
                <Badge color="green">{category.categoryName}</Badge>
              </Link>
            )}
            <Badge color={m.type === PrescriptionType.Prescription ? "amber" : "blue"}>
              {m.type === PrescriptionType.Prescription ? t("med.prescription") : t("med.noPrescription")}
            </Badge>
          </div>
          <h1 className="mt-3 text-3xl font-bold tracking-tight text-slate-900">{m.medicationName}</h1>
          <p className="mt-4 text-3xl font-bold text-emerald-700">{formatPrice(m.price, lang)}</p>

          <dl className="mt-6 grid grid-cols-1 gap-3 text-sm sm:grid-cols-3">
            <Info icon={Factory} label={t("med.producer")} value={m.producer} />
            <Info
              icon={Package}
              label={t("med.stock")}
              value={available ? `${m.quantity} ${t("med.pcs")}` : t(m.status === MedicationStatus.Inactive ? "med.inactive" : "med.outOfStock")}
            />
            <Info icon={CalendarClock} label={t("med.expiry")} value={new Date(m.expiryDate).toLocaleDateString(lang === "en" ? "en-GB" : "ru-RU")} />
          </dl>

          <div className="mt-8 flex flex-wrap gap-3">
            {inCart ? (
              <div className="flex items-center gap-3">
                <div className="flex items-center rounded-xl ring-1 ring-slate-200">
                  <button className="px-4 py-2.5 text-lg text-slate-600 hover:text-slate-900" onClick={() => cartActions.change(m.id, false)} disabled={cartActions.busy}>
                    −
                  </button>
                  <span className="min-w-8 text-center font-semibold">{inCart.count}</span>
                  <button
                    className="px-4 py-2.5 text-lg text-slate-600 hover:text-slate-900 disabled:opacity-40"
                    onClick={() => cartActions.change(m.id, true)}
                    disabled={cartActions.busy || inCart.count >= m.quantity}
                  >
                    +
                  </button>
                </div>
                <Button href="/cart" variant="soft">
                  {t("med.inCart")} → {t("nav.cart")}
                </Button>
              </div>
            ) : (
              <Button onClick={() => cartActions.add(m.id)} disabled={!available} loading={cartActions.adding === m.id} className="px-6">
                <ShoppingCart size={18} /> {available ? t("med.addToCart") : t("med.outOfStock")}
              </Button>
            )}
            <Button variant="secondary" onClick={() => favorites.toggle(m.id)} className={fav ? "!text-red-600" : ""}>
              <Heart size={18} fill={fav ? "currentColor" : "none"} />
              {fav ? t("med.removeFavorite") : t("med.addFavorite")}
            </Button>
          </div>

          {m.description && (
            <div className="mt-8 border-t border-slate-100 pt-6">
              <h2 className="mb-2 font-semibold text-slate-900">{t("med.description")}</h2>
              <p className="whitespace-pre-line leading-relaxed text-slate-600">{m.description}</p>
            </div>
          )}
        </div>
      </div>

      {related.length > 0 && (
        <section className="mt-12">
          <h2 className="mb-5 text-2xl font-bold tracking-tight text-slate-900">{t("med.related")}</h2>
          <MedicationGrid items={related} />
        </section>
      )}
    </div>
  );
}

function Info({ icon: Icon, label, value }) {
  return (
    <div className="rounded-xl bg-slate-50 p-3">
      <dt className="flex items-center gap-1.5 text-xs text-slate-500">
        <Icon size={14} /> {label}
      </dt>
      <dd className="mt-1 font-semibold text-slate-900">{value}</dd>
    </div>
  );
}
