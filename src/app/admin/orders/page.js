"use client";

import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { api } from "@/lib/api";
import { useI18n } from "@/lib/i18n";
import { useAdminMutation } from "@/lib/useAdminMutation";
import PageHeader from "@/components/admin/PageHeader";
import OrderCard from "@/components/OrderCard";
import { EmptyState, ErrorState, Spinner } from "@/components/ui";

export default function AdminOrdersPage() {
  const { t } = useI18n();
  const [filter, setFilter] = useState("all");
  const orders = useQuery({ queryKey: ["allOrders"], queryFn: api.allOrders });
  const users = useQuery({ queryKey: ["users"], queryFn: api.users });
  const cancel = useAdminMutation(api.cancelOrder, ["allOrders", "medications", "categories"]);

  const userName = (id) => {
    const u = users.data?.find((x) => x.id === id);
    return u ? `${u.firstName} ${u.lastName} · ${u.phoneNumber}` : `#${id}`;
  };
  const list = (orders.data || []).filter((o) => (filter === "all" ? true : filter === "canceled" ? o.isCanceled : !o.isCanceled));

  return (
    <div>
      <PageHeader
        title={t("admin.orders")}
        action={
          <div className="flex rounded-xl bg-white p-1 ring-1 ring-slate-200">
            {[
              ["all", t("common.all")],
              ["active", t("orders.active")],
              ["canceled", t("orders.canceled")],
            ].map(([key, label]) => (
              <button
                key={key}
                onClick={() => setFilter(key)}
                className={`rounded-lg px-3 py-1.5 text-sm font-medium ${filter === key ? "bg-emerald-600 text-white" : "text-slate-600 hover:bg-slate-100"}`}
              >
                {label}
              </button>
            ))}
          </div>
        }
      />
      {orders.isLoading ? (
        <Spinner />
      ) : orders.isError ? (
        <ErrorState error={orders.error} onRetry={orders.refetch} />
      ) : list.length === 0 ? (
        <EmptyState title={t("orders.empty")} />
      ) : (
        <div className="grid gap-4 xl:grid-cols-2">
          {list.map((o) => (
            <OrderCard key={o.id} order={o} customer={userName(o.userId)} onCancel={cancel.mutate} canceling={cancel.isPending && cancel.variables === o.id} />
          ))}
        </div>
      )}
    </div>
  );
}
