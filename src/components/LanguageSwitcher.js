"use client";

import { Globe } from "lucide-react";
import { LANGUAGES, useI18n } from "@/lib/i18n";

export default function LanguageSwitcher({ className = "" }) {
  const { lang, setLang } = useI18n();
  return (
    <label className={`relative inline-flex items-center gap-1 rounded-xl px-2 py-2 text-sm text-slate-600 hover:bg-slate-100 ${className}`}>
      <Globe size={18} />
      <select
        value={lang}
        onChange={(e) => setLang(e.target.value)}
        className="cursor-pointer appearance-none bg-transparent pr-1 font-medium focus:outline-none"
        aria-label="Language"
      >
        {LANGUAGES.map((l) => (
          <option key={l.code} value={l.code}>
            {l.short}
          </option>
        ))}
      </select>
    </label>
  );
}
