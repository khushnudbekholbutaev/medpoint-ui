"use client";

import Link from "next/link";
import { useQuery } from "@tanstack/react-query";
import { Banknote, Package, Pill, Users } from "lucide-react";
import { api } from "@/lib/api";
import { fallbackImage, imageUrl } from "@/lib/config";
import { formatDate, formatPrice } from "@/lib/format";
import { useI18n } from "@/lib/i18n";
import PageHeader from "@/components/admin/PageHeader";
import { Badge } from "@/components/ui";

export default function AdminDashboard() {
  const { t, lang } = useI18n();
  const meds = useQuery({ queryKey: ["medications", 1, 1], queryFn: () => api.medications({ page: 1, size: 1 }) });
  const orders = useQuery({ queryKey: ["allOrders"], queryFn: api.allOrders });
  const users = useQuery({ queryKey: ["users"], queryFn: api.users });
  const categories = useQuery({ queryKey: ["categories"], queryFn: api.categories });

  const activeOrders = (orders.data || []).filter((o) => !o.isCanceled);
  const revenue = activeOrders.reduce((sum, o) => sum + Number(o.totalAmount || 0), 0);
  const lowStock = (categories.data || [])
    .flatMap((c) => c.medications || [])
    .filter((m) => m.quantity <= 10)
    .sort((a, b) => a.quantity - b.quantity)
    .slice(0, 6);

  return (
    <div>
      <PageHeader title={t("admin.dashboard")} />
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Stat icon={Pill} label={t("admin.stats.medications")} value={meds.data?.total ?? "—"} color="bg-emerald-50 text-emerald-600" />
        <Stat icon={Package} label={t("admin.stats.orders")} value={orders.data?.length ?? "—"} color="bg-sky-50 text-sky-600" />
        <Stat icon={Users} label={t("admin.stats.users")} value={users.data?.length ?? "—"} color="bg-violet-50 text-violet-600" />
        <Stat icon={Banknote} label={t("admin.stats.revenue")} value={orders.data ? formatPrice(revenue, lang) : "—"} color="bg-amber-50 text-amber-600" />
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-[2fr_1fr]">
        <section className="rounded-2xl bg-white p-5 ring-1 ring-slate-100">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="font-semibold text-slate-900">{t("admin.recentOrders")}</h2>
            <Link href="/admin/orders" className="text-sm font-medium text-emerald-700">
              {t("home.seeAll")}
            </Link>
          </div>
          <ul className="divide-y divide-slate-50">
            {(orders.data || []).slice(0, 6).map((o) => (
              <li key={o.id} className="flex items-center justify-between gap-3 py-3 text-sm">
                <div>
                  <p className="font-medium text-slate-900">#{o.id}</p>
                  <p className="text-xs text-slate-500">{formatDate(o.orderDate, lang)}</p>
                </div>
                <Badge color={o.isCanceled ? "red" : "green"}>{o.isCanceled ? t("orders.canceled") : t("orders.active")}</Badge>
                <span className="font-semibold">{formatPrice(o.totalAmount, lang)}</span>
              </li>
            ))}
            {orders.data?.length === 0 && <li className="py-6 text-center text-sm text-slate-400">{t("orders.empty")}</li>}
          </ul>
        </section>

        <section className="rounded-2xl bg-white p-5 ring-1 ring-slate-100">
          <h2 className="mb-4 font-semibold text-slate-900">{t("admin.lowStock")}</h2>
          <ul className="space-y-3">
            {lowStock.map((m) => (
              <li key={m.id} className="flex items-center gap-3 text-sm">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img onError={fallbackImage} src={imageUrl(m.imageUrl)} alt="" className="h-10 w-10 rounded-lg bg-slate-50 object-contain p-1" />
                <span className="min-w-0 flex-1 truncate">{m.medicationName}</span>
                <Badge color={m.quantity === 0 ? "red" : "amber"}>
                  {m.quantity} {t("med.pcs")}
                </Badge>
              </li>
            ))}
            {lowStock.length === 0 && <li className="py-6 text-center text-sm text-slate-400">—</li>}
          </ul>
        </section>
      </div>
    </div>
  );
}

function Stat({ icon: Icon, label, value, color }) {
  return (
    <div className="flex items-center gap-4 rounded-2xl bg-white p-5 ring-1 ring-slate-100">
      <span className={`flex h-12 w-12 items-center justify-center rounded-xl ${color}`}>
        <Icon size={22} />
      </span>
      <div>
        <p className="text-sm text-slate-500">{label}</p>
        <p className="text-xl font-bold text-slate-900 sm:text-2xl">{value}</p>
      </div>
    </div>
  );
}
