"use client";

import Link from "next/link";
import { fallbackImage, imageUrl } from "@/lib/config";
import { formatDate, formatPrice } from "@/lib/format";
import { useI18n } from "@/lib/i18n";
import { Badge, Button } from "./ui";

export default function OrderCard({ order, onCancel, canceling, customer }) {
  const { t, lang } = useI18n();
  return (
    <div className="rounded-2xl bg-white p-5">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
        <div>
          <p className="font-semibold text-slate-900">
            {t("orders.order")} #{order.id}
          </p>
          <p className="text-sm text-slate-500">
            {formatDate(order.orderDate, lang)}
            {customer && <> · {customer}</>}
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Badge color={order.isCanceled ? "red" : "green"}>{order.isCanceled ? t("orders.canceled") : t("orders.active")}</Badge>
          <span className="font-bold text-slate-900">{formatPrice(order.totalAmount, lang)}</span>
        </div>
      </div>
      <ul className="mt-4 space-y-3">
        {order.details?.map((d) => (
          <li key={d.id} className="flex items-center gap-3 text-sm">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img onError={fallbackImage} src={imageUrl(d.medication?.imageUrl)} alt="" className="h-12 w-12 rounded-lg bg-slate-50 object-contain p-1" />
            <Link href={`/medications/${d.medicationId}`} className="min-w-0 flex-1 truncate text-slate-700 hover:text-emerald-700">
              {d.medication?.medicationName || `#${d.medicationId}`}
            </Link>
            <span className="text-slate-500">
              {d.quantity} × {formatPrice(d.price, lang)}
            </span>
          </li>
        ))}
      </ul>
      {onCancel && !order.isCanceled && (
        <div className="mt-4 flex justify-end">
          <Button
            variant="secondary"
            className="!text-red-600"
            loading={canceling}
            onClick={() => {
              if (window.confirm(t("orders.confirmCancel"))) onCancel(order.id);
            }}
          >
            {t("orders.cancel")}
          </Button>
        </div>
      )}
    </div>
  );
}
