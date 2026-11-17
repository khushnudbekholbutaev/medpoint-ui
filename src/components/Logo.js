import Link from "next/link";

export default function Logo({ href = "/", suffix }) {
  return (
    <Link href={href} className="flex items-center gap-2">
      <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-600 text-white shadow-sm">
        <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
          <path d="M12 5v14M5 12h14" />
        </svg>
      </span>
      <span className="text-lg font-bold tracking-tight text-slate-900">
        Med<span className="text-emerald-600">Point</span>
        {suffix && <span className="ml-1.5 text-sm font-medium text-slate-400">{suffix}</span>}
      </span>
    </Link>
  );
}
