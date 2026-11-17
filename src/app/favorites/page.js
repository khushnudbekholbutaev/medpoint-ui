"use client";

import { useI18n } from "@/lib/i18n";
import { useFavorites } from "@/lib/shop";
import { MedicationGrid } from "@/components/MedicationCard";
import RequireAuth from "@/components/RequireAuth";
import { Button, EmptyState, ErrorState, Spinner } from "@/components/ui";

export default function FavoritesPage() {
  return (
    <RequireAuth>
      <Favorites />
    </RequireAuth>
  );
}

function Favorites() {
  const { t } = useI18n();
  const favorites = useFavorites();
  const meds = favorites.items.map((f) => f.medication).filter(Boolean);

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
      <h1 className="mb-6 text-3xl font-bold tracking-tight text-slate-900">{t("favorites.title")}</h1>
      {favorites.isLoading ? (
        <Spinner />
      ) : favorites.isError ? (
        <ErrorState error={favorites.error} onRetry={favorites.refetch} />
      ) : meds.length === 0 ? (
        <EmptyState title={t("favorites.empty")} text={t("favorites.emptyText")} action={<Button href="/catalog">{t("cart.goCatalog")}</Button>} />
      ) : (
        <MedicationGrid items={meds} />
      )}
    </div>
  );
}
