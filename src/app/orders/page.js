"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { api } from "@/lib/api";
import { useI18n } from "@/lib/i18n";
import { useErrorMessage } from "@/lib/shop";
import { useToast } from "@/lib/toast";
import OrderCard from "@/components/OrderCard";
import RequireAuth from "@/components/RequireAuth";
import { Button, EmptyState, ErrorState, Spinner } from "@/components/ui";

export default function OrdersPage() {
  return (
    <RequireAuth>
      <Orders />
    </RequireAuth>
  );
}

function Orders() {
  const { t } = useI18n();
  const qc = useQueryClient();
  const toast = useToast();
  const errorMessage = useErrorMessage();
  const orders = useQuery({ queryKey: ["myOrders"], queryFn: api.myOrders });
  const cancel = useMutation({
    mutationFn: api.cancelOrder,
    onSuccess: () => qc.invalidateQueries({ queryKey: ["myOrders"] }),
    onError: (err) => toast(errorMessage(err), "error"),
  });

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6">
      <h1 className="mb-6 text-3xl font-bold tracking-tight text-slate-900">{t("orders.title")}</h1>
      {orders.isLoading ? (
        <Spinner />
      ) : orders.isError ? (
        <ErrorState error={orders.error} onRetry={orders.refetch} />
      ) : orders.data.length === 0 ? (
        <EmptyState title={t("orders.empty")} action={<Button href="/catalog">{t("cart.goCatalog")}</Button>} />
      ) : (
        <div className="space-y-4">
          {orders.data.map((o) => (
            <OrderCard key={o.id} order={o} onCancel={cancel.mutate} canceling={cancel.isPending && cancel.variables === o.id} />
          ))}
        </div>
      )}
    </div>
  );
}
