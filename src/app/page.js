"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { ArrowRight, BadgeCheck, ChevronLeft, ChevronRight, Stethoscope, Truck } from "lucide-react";
import { api } from "@/lib/api";
import { fallbackImage, imageUrl } from "@/lib/config";
import { useI18n } from "@/lib/i18n";
import { MedicationGrid } from "@/components/MedicationCard";
import { Button, ErrorState, Spinner } from "@/components/ui";

export default function HomePage() {
  const { t } = useI18n();
  const banners = useQuery({ queryKey: ["banners"], queryFn: api.banners });
  const popular = useQuery({ queryKey: ["mostLiked"], queryFn: api.mostLiked });
  const latest = useQuery({ queryKey: ["medications", 1, 8], queryFn: () => api.medications({ page: 1, size: 8 }) });
  const categories = useQuery({ queryKey: ["categories"], queryFn: api.categories });

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6">
      <Hero banners={banners.data || []} />

      <section className="mt-8 grid gap-3 sm:grid-cols-3">
        <Feature icon={Truck} title={t("home.features.fast")} text={t("home.features.fastText")} />
        <Feature icon={BadgeCheck} title={t("home.features.quality")} text={t("home.features.qualityText")} />
        <Feature icon={Stethoscope} title={t("home.features.support")} text={t("home.features.supportText")} />
      </section>

      {categories.data?.length > 0 && (
        <section className="mt-14">
          <SectionTitle title={t("home.categories")} href="/catalog" />
          <div className="flex flex-wrap gap-2">
            {categories.data.map((c) => (
              <Link
                key={c.id}
                href={`/catalog?category=${c.id}`}
                className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition hover:border-emerald-300 hover:bg-emerald-50 hover:text-emerald-800"
              >
                {c.categoryName}
                <span className="ml-1.5 text-slate-400">{c.medications?.length ?? 0}</span>
              </Link>
            ))}
          </div>
        </section>
      )}

      {popular.data?.length > 0 && (
        <section className="mt-14">
          <SectionTitle title={t("home.popular")} />
          <MedicationGrid items={popular.data.slice(0, 8)} />
        </section>
      )}

      <section className="mt-14">
        <SectionTitle title={t("home.newArrivals")} href="/catalog" />
        {latest.isLoading ? (
          <Spinner />
        ) : latest.isError ? (
          <ErrorState error={latest.error} onRetry={latest.refetch} />
        ) : (
          <MedicationGrid items={latest.data.items} />
        )}
      </section>
    </div>
  );
}

function Hero({ banners }) {
  const { t } = useI18n();
  const [index, setIndex] = useState(0);
  const count = banners.length;

  useEffect(() => {
    if (count < 2) return;
    const id = setInterval(() => setIndex((i) => (i + 1) % count), 6000);
    return () => clearInterval(id);
  }, [count]);

  if (count === 0) {
    return (
      <section className="mt-6 overflow-hidden rounded-3xl bg-gradient-to-br from-emerald-600 via-emerald-600 to-teal-500 px-6 py-14 text-white sm:px-12 sm:py-20">
        <div className="max-w-xl">
          <p className="mb-3 inline-block rounded-full bg-white/15 px-3 py-1 text-xs font-semibold uppercase tracking-wider">{t("tagline")}</p>
          <h1 className="text-3xl font-bold leading-tight sm:text-5xl">{t("home.heroTitle")}</h1>
          <p className="mt-4 text-emerald-50 sm:text-lg">{t("home.heroText")}</p>
          <Button href="/catalog" variant="secondary" className="mt-8 !text-emerald-700">
            {t("home.shopNow")} <ArrowRight size={16} />
          </Button>
        </div>
      </section>
    );
  }

  const banner = banners[index % count];
  const href = banner.medicationId ? `/medications/${banner.medicationId}` : banner.categoryId ? `/catalog?category=${banner.categoryId}` : "/catalog";

  return (
    <section className="relative mt-6 overflow-hidden rounded-3xl bg-emerald-700 text-white">
      <div className="grid items-center gap-6 sm:grid-cols-2">
        <div className="relative z-10 px-6 py-12 sm:px-12 sm:py-16">
          <h1 className="text-3xl font-bold leading-tight sm:text-4xl">{banner.title}</h1>
          <p className="mt-3 text-emerald-50">{banner.description}</p>
          <Button href={href} variant="secondary" className="mt-6 !text-emerald-700">
            {t("home.shopNow")} <ArrowRight size={16} />
          </Button>
        </div>
        <div className="h-56 sm:h-full sm:min-h-[320px]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img onError={fallbackImage} src={imageUrl(banner.imageUrl)} alt={banner.title} className="h-full w-full object-cover" />
        </div>
      </div>
      {count > 1 && (
        <div className="absolute bottom-4 left-6 z-10 flex items-center gap-2 sm:left-12">
          <button onClick={() => setIndex((i) => (i - 1 + count) % count)} className="rounded-full bg-white/20 p-1.5 hover:bg-white/30" aria-label="previous">
            <ChevronLeft size={18} />
          </button>
          {banners.map((b, i) => (
            <span key={b.id} className={`h-1.5 rounded-full transition-all ${i === index % count ? "w-6 bg-white" : "w-1.5 bg-white/50"}`} />
          ))}
          <button onClick={() => setIndex((i) => (i + 1) % count)} className="rounded-full bg-white/20 p-1.5 hover:bg-white/30" aria-label="next">
            <ChevronRight size={18} />
          </button>
        </div>
      )}
    </section>
  );
}

function Feature({ icon: Icon, title, text }) {
  return (
    <div className="flex items-center gap-4 rounded-2xl border border-slate-100 bg-white p-5">
      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
        <Icon size={22} />
      </span>
      <div>
        <p className="font-semibold text-slate-900">{title}</p>
        <p className="text-sm text-slate-500">{text}</p>
      </div>
    </div>
  );
}

function SectionTitle({ title, href }) {
  const { t } = useI18n();
  return (
    <div className="mb-5 flex items-end justify-between">
      <h2 className="text-2xl font-bold tracking-tight text-slate-900">{title}</h2>
      {href && (
        <Link href={href} className="flex items-center gap-1 text-sm font-semibold text-emerald-700 hover:text-emerald-800">
          {t("home.seeAll")} <ArrowRight size={15} />
        </Link>
      )}
    </div>
  );
}
