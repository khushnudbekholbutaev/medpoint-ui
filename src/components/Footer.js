"use client";

import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import Logo from "./Logo";

export default function Footer() {
  const { t } = useI18n();
  return (
    <footer className="mt-20 border-t border-slate-200 bg-white">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 sm:px-6 md:grid-cols-3">
        <div>
          <Logo />
          <p className="mt-3 max-w-xs text-sm text-slate-500">{t("footer.about")}</p>
        </div>
        <div className="text-sm">
          <p className="mb-3 font-semibold text-slate-900">{t("nav.catalog")}</p>
          <div className="flex flex-col gap-2 text-slate-500">
            <Link href="/catalog" className="hover:text-emerald-700">{t("catalog.allMeds")}</Link>
            <Link href="/favorites" className="hover:text-emerald-700">{t("nav.favorites")}</Link>
            <Link href="/orders" className="hover:text-emerald-700">{t("nav.orders")}</Link>
          </div>
        </div>
        <div className="text-sm">
          <p className="mb-3 font-semibold text-slate-900">{t("footer.contact")}</p>
          <div className="flex flex-col gap-2 text-slate-500">
            <span className="flex items-center gap-2"><Phone size={15} /> +998 71 200 00 00</span>
            <span className="flex items-center gap-2"><Mail size={15} /> info@medpoint.uz</span>
            <span className="flex items-center gap-2"><MapPin size={15} /> Toshkent, O&apos;zbekiston</span>
          </div>
        </div>
      </div>
      <div className="border-t border-slate-100 py-5 text-center text-xs text-slate-400">
        © {new Date().getFullYear()} MedPoint. {t("footer.rights")}.
      </div>
    </footer>
  );
}
