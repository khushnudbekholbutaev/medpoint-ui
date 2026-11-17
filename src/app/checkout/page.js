"use client";

import { useEffect, useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Banknote, CheckCircle2, CreditCard, Smartphone } from "lucide-react";
import { api } from "@/lib/api";
import { useAuth } from "@/lib/auth";
import { fallbackImage, imageUrl } from "@/lib/config";
import { formatPrice } from "@/lib/format";
import { useI18n } from "@/lib/i18n";
import { useCart, useErrorMessage } from "@/lib/shop";
import RequireAuth from "@/components/RequireAuth";
import { Button, EmptyState, Field, Spinner, Textarea } from "@/components/ui";

const METHODS = [
  { id: "Card", key: "checkout.card", icon: CreditCard },
  { id: "Click", key: "checkout.click", icon: Smartphone },
  { id: "Payme", key: "checkout.payme", icon: Smartphone },
  { id: "Cash", key: "checkout.cash", icon: Banknote },
];

export default function CheckoutPage() {
  return (
    <RequireAuth>
      <Checkout />
    </RequireAuth>
  );
}

function Checkout() {
  const { t, lang } = useI18n();
  const { user } = useAuth();
  const cart = useCart();
  const qc = useQueryClient();
  const errorMessage = useErrorMessage();
  const [address, setAddress] = useState("");
  const [method, setMethod] = useState("Card");
  const [done, setDone] = useState(null);

  useEffect(() => {
    if (user?.address) setAddress((a) => a || user.address);
  }, [user]);

  const place = useMutation({
    mutationFn: async () => {
      // Remember a new address on the profile for next time.
      if (user && address.trim() && address.trim() !== user.address) {
        await api.updateUser(user.id, { firstName: user.firstName, lastName: user.lastName, address: address.trim() });
      }
      const order = await api.checkout();
      await api.pay(order.id, method);
      return order;
    },
    onSuccess: (order) => {
      setDone(order);
      qc.invalidateQueries();
    },
  });

  if (done) {
    return (
      <div className="mx-auto max-w-lg px-4 py-20 text-center">
        <CheckCircle2 size={64} className="mx-auto text-emerald-500" />
        <h1 className="mt-4 text-3xl font-bold text-slate-900">{t("checkout.success")}</h1>
        <p className="mt-2 text-slate-600">
          {t("checkout.successText")}: <span className="font-semibold text-slate-900">#{done.id}</span>
        </p>
        <p className="mt-1 text-slate-600">{formatPrice(done.totalAmount, lang)}</p>
        <div className="mt-8 flex justify-center gap-3">
          <Button href="/orders">{t("checkout.viewOrders")}</Button>
          <Button href="/catalog" variant="secondary">
            {t("nav.catalog")}
          </Button>
        </div>
      </div>
    );
  }

  if (cart.isLoading) return <Spinner />;
  if (cart.items.length === 0) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-12">
        <EmptyState title={t("cart.empty")} text={t("cart.emptyText")} action={<Button href="/catalog">{t("cart.goCatalog")}</Button>} />
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6">
      <h1 className="text-3xl font-bold tracking-tight text-slate-900">{t("checkout.title")}</h1>
      <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_340px]">
        <div className="space-y-6">
          <section className="rounded-2xl bg-white p-6">
            <Field label={t("checkout.address")}>
              <Textarea rows={3} value={address} onChange={(e) => setAddress(e.target.value)} placeholder="Toshkent sh., ..." />
            </Field>
          </section>

          <section className="rounded-2xl bg-white p-6">
            <p className="mb-3 text-sm font-medium text-slate-700">{t("checkout.payment")}</p>
            <div className="grid gap-3 sm:grid-cols-2">
              {METHODS.map(({ id, key, icon: Icon }) => (
                <button
                  key={id}
                  onClick={() => setMethod(id)}
                  className={`flex items-center gap-3 rounded-xl p-4 text-left text-sm font-medium ring-1 transition ${
                    method === id ? "bg-emerald-50 text-emerald-800 ring-2 ring-emerald-500" : "text-slate-700 ring-slate-200 hover:bg-slate-50"
                  }`}
                >
                  <Icon size={20} /> {t(key)}
                </button>
              ))}
            </div>
          </section>
        </div>

        <aside className="h-fit rounded-2xl bg-white p-6">
          <h2 className="text-lg font-semibold text-slate-900">{t("cart.summary")}</h2>
          <ul className="mt-4 space-y-3">
            {cart.items.map((i) => (
              <li key={i.id} className="flex items-center gap-3 text-sm">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img onError={fallbackImage} src={imageUrl(i.medication?.imageUrl)} alt="" className="h-10 w-10 rounded-lg bg-slate-50 object-contain p-1" />
                <span className="min-w-0 flex-1 truncate text-slate-700">
                  {i.medication?.medicationName} × {i.count}
                </span>
                <span className="font-medium">{formatPrice(i.count * Number(i.medication?.price || 0), lang)}</span>
              </li>
            ))}
          </ul>
          <div className="mt-4 flex justify-between border-t border-slate-100 pt-4 text-base font-bold">
            <span>{t("common.total")}</span>
            <span>{formatPrice(cart.total, lang)}</span>
          </div>
          {place.isError && <p className="mt-4 rounded-xl bg-red-50 p-3 text-sm text-red-700">{errorMessage(place.error)}</p>}
          <Button className="mt-6 w-full py-3" onClick={() => place.mutate()} loading={place.isPending}>
            {t("checkout.place")}
          </Button>
        </aside>
      </div>
    </div>
  );
}
