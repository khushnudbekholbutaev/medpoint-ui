"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { api, ApiError } from "./api";
import { useAuth } from "./auth";
import { useI18n } from "./i18n";
import { useToast } from "./toast";

/** Readable message for an API error in the current language. */
export function useErrorMessage() {
  const { t } = useI18n();
  return (err) => (err instanceof ApiError && err.status === 0 ? t("common.networkError") : err?.message || t("common.error"));
}

export function useCart() {
  const { isLoggedIn } = useAuth();
  const query = useQuery({ queryKey: ["cart"], queryFn: api.cart, enabled: isLoggedIn });
  const items = query.data || [];
  const count = items.reduce((sum, i) => sum + i.count, 0);
  const total = items.reduce((sum, i) => sum + i.count * Number(i.medication?.price || 0), 0);
  return { ...query, items, count, total };
}

export function useCartActions() {
  const qc = useQueryClient();
  const router = useRouter();
  const toast = useToast();
  const { t } = useI18n();
  const { isLoggedIn } = useAuth();
  const errorMessage = useErrorMessage();
  const refresh = () => qc.invalidateQueries({ queryKey: ["cart"] });
  const onError = (err) => toast(errorMessage(err), "error");

  const add = useMutation({
    mutationFn: async (medicationId) => {
      try {
        return await api.addToCart(medicationId);
      } catch (err) {
        // Already in the cart → add one more.
        if (err instanceof ApiError && err.status === 409) return api.changeCartCount(medicationId, true);
        throw err;
      }
    },
    onSuccess: () => {
      refresh();
      toast(t("cart.added"));
    },
    onError,
  });

  const change = useMutation({
    mutationFn: ({ medicationId, increase }) => api.changeCartCount(medicationId, increase),
    onSuccess: refresh,
    onError,
  });

  const remove = useMutation({ mutationFn: (id) => api.removeFromCart(id), onSuccess: refresh, onError });

  return {
    add: (medicationId) => {
      if (!isLoggedIn) {
        toast(t("cart.loginRequired"), "error");
        router.push("/login");
        return;
      }
      add.mutate(medicationId);
    },
    adding: add.isPending ? add.variables : null,
    change: (medicationId, increase) => change.mutate({ medicationId, increase }),
    remove: (id) => remove.mutate(id),
    busy: change.isPending || remove.isPending,
  };
}

export function useFavorites() {
  const { isLoggedIn } = useAuth();
  const qc = useQueryClient();
  const router = useRouter();
  const toast = useToast();
  const errorMessage = useErrorMessage();
  const query = useQuery({ queryKey: ["favorites"], queryFn: api.favorites, enabled: isLoggedIn });
  const ids = new Set((query.data || []).map((f) => f.medicationId));

  const toggle = useMutation({
    mutationFn: (medicationId) => (ids.has(medicationId) ? api.removeFavorite(medicationId) : api.addFavorite(medicationId)),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["favorites"] }),
    onError: (err) => toast(errorMessage(err), "error"),
  });

  return {
    ...query,
    items: query.data || [],
    isFavorite: (id) => ids.has(id),
    toggle: (id) => {
      if (!isLoggedIn) {
        router.push("/login");
        return;
      }
      toggle.mutate(id);
    },
  };
}
