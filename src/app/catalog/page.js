"use client";

import { Suspense } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import { api } from "@/lib/api";
import { useI18n } from "@/lib/i18n";
import { MedicationGrid } from "@/components/MedicationCard";
import { EmptyState, ErrorState, Pagination, Spinner } from "@/components/ui";

const PAGE_SIZE = 12;

export default function CatalogPage() {
  return (
    <Suspense fallback={<Spinner />}>
      <Catalog />
    </Suspense>
  );
}

function Catalog() {
  const { t } = useI18n();
  const router = useRouter();
  const params = useSearchParams();
  const q = params.get("q") || "";
  const categoryId = params.get("category");
  const page = Number(params.get("page") || 1);

  const catalogs = useQuery({ queryKey: ["catalogs"], queryFn: api.catalogs });
  const meds = useQuery({
    queryKey: ["catalog", q, categoryId, page],
    queryFn: () =>
      q
        ? api.searchMedications(q, { page, size: PAGE_SIZE })
        : categoryId
          ? api.medicationsByCategory(categoryId, { page, size: PAGE_SIZE })
          : api.medications({ page, size: PAGE_SIZE }),
    placeholderData: (prev) => prev,
  });

  const setPage = (p) => {
    const next = new URLSearchParams(params);
    next.set("page", p);
    router.push(`/catalog?${next}`);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const currentCategory = catalogs.data?.flatMap((c) => c.categories || []).find((c) => String(c.id) === categoryId);
  const title = q ? `${t("catalog.searchFor")}: “${q}”` : currentCategory?.categoryName || t("catalog.allMeds");

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
      <h1 className="text-3xl font-bold tracking-tight text-slate-900">{t("catalog.title")}</h1>

      <div className="mt-6 grid gap-8 lg:grid-cols-[240px_1fr]">
        <aside className="min-w-0 lg:sticky lg:top-24 lg:self-start">
          <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-slate-400">{t("catalog.filter")}</p>
          <div className="flex gap-2 overflow-x-auto pb-2 lg:flex-col lg:gap-0.5 lg:overflow-visible">
            <CategoryLink href="/catalog" active={!categoryId && !q} label={t("catalog.allMeds")} />
            {catalogs.data?.map((catalog) => (
              <div key={catalog.id} className="contents lg:block">
                <p className="hidden px-3 pb-1 pt-4 text-sm font-semibold text-slate-900 lg:block">{catalog.catalogName}</p>
                {catalog.categories?.map((c) => (
                  <CategoryLink key={c.id} href={`/catalog?category=${c.id}`} active={String(c.id) === categoryId} label={c.categoryName} />
                ))}
              </div>
            ))}
          </div>
        </aside>

        <section className="min-w-0">
          <div className="mb-5 flex items-baseline justify-between gap-4">
            <h2 className="text-xl font-semibold text-slate-900">{title}</h2>
            {meds.data?.total != null && (
              <span className="shrink-0 text-sm text-slate-500">
                {meds.data.total} {t("catalog.results")}
              </span>
            )}
          </div>

          {meds.isLoading ? (
            <Spinner />
          ) : meds.isError ? (
            <ErrorState error={meds.error} onRetry={meds.refetch} />
          ) : meds.data.items.length === 0 ? (
            <EmptyState title={t("common.empty")} />
          ) : (
            <>
              <MedicationGrid items={meds.data.items} />
              <Pagination page={page} totalPages={meds.data.totalPages} onChange={setPage} />
            </>
          )}
        </section>
      </div>
    </div>
  );
}

function CategoryLink({ href, active, label }) {
  return (
    <Link
      href={href}
      className={`shrink-0 whitespace-nowrap rounded-xl px-3 py-2 text-sm transition lg:whitespace-normal ${
        active ? "bg-emerald-600 font-semibold text-white lg:bg-emerald-50 lg:text-emerald-800" : "bg-white text-slate-600 hover:bg-slate-100 lg:bg-transparent"
      }`}
    >
      {label}
    </Link>
  );
}
