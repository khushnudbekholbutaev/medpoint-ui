"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { FolderTree, Image as ImageIcon, LayoutDashboard, LogOut, Menu, Package, Pill, Store, Users, X } from "lucide-react";
import { useAuth } from "@/lib/auth";
import { useI18n } from "@/lib/i18n";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import Logo from "@/components/Logo";
import { Button, EmptyState, Spinner } from "@/components/ui";

const NAV = [
  { href: "/admin", key: "admin.dashboard", icon: LayoutDashboard },
  { href: "/admin/medications", key: "admin.medications", icon: Pill },
  { href: "/admin/categories", key: "admin.categories", icon: FolderTree },
  { href: "/admin/banners", key: "admin.banners", icon: ImageIcon },
  { href: "/admin/orders", key: "admin.orders", icon: Package },
  { href: "/admin/users", key: "admin.users", icon: Users },
];

export default function AdminLayout({ children }) {
  const { t } = useI18n();
  const { ready, isLoggedIn, isAdmin, user, logout } = useAuth();
  const pathname = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (ready && !isLoggedIn) router.replace(`/login?next=${encodeURIComponent(pathname)}`);
  }, [ready, isLoggedIn, router, pathname]);

  if (!ready || !isLoggedIn) return <Spinner className="min-h-screen" />;
  if (!isAdmin) {
    return (
      <div className="mx-auto max-w-lg px-4 py-24">
        <EmptyState title={t("admin.noAccess")} action={<Button href="/">{t("admin.toShop")}</Button>} />
      </div>
    );
  }

  const sidebar = (
    <nav className="flex h-full flex-col gap-1 p-4">
      <div className="mb-6 px-2">
        <Logo href="/admin" suffix="Admin" />
      </div>
      {NAV.map(({ href, key, icon: Icon }) => {
        const active = href === "/admin" ? pathname === "/admin" : pathname.startsWith(href);
        return (
          <Link
            key={href}
            href={href}
            onClick={() => setOpen(false)}
            className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition ${
              active ? "bg-emerald-600 text-white" : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
            }`}
          >
            <Icon size={18} /> {t(key)}
          </Link>
        );
      })}
      <div className="mt-auto space-y-1 border-t border-slate-100 pt-4">
        <Link href="/" className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-slate-600 hover:bg-slate-100">
          <Store size={18} /> {t("admin.toShop")}
        </Link>
        <button
          onClick={() => {
            logout();
            router.push("/");
          }}
          className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-red-600 hover:bg-red-50"
        >
          <LogOut size={18} /> {t("nav.logout")}
        </button>
      </div>
    </nav>
  );

  return (
    <div className="min-h-screen bg-slate-50 lg:grid lg:grid-cols-[260px_1fr]">
      <aside className="hidden border-r border-slate-200 bg-white lg:block">
        <div className="sticky top-0 h-screen">{sidebar}</div>
      </aside>

      {open && (
        <div className="fixed inset-0 z-50 bg-slate-900/40 lg:hidden" onClick={() => setOpen(false)}>
          <aside className="h-full w-72 bg-white" onClick={(e) => e.stopPropagation()}>
            {sidebar}
          </aside>
        </div>
      )}

      <div className="min-w-0">
        <header className="sticky top-0 z-30 flex h-16 items-center gap-3 border-b border-slate-200 bg-white/90 px-4 backdrop-blur sm:px-6">
          <button className="rounded-lg p-2 text-slate-600 hover:bg-slate-100 lg:hidden" onClick={() => setOpen(true)} aria-label="menu">
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
          <p className="font-semibold text-slate-900">{t("admin.title")}</p>
          <div className="ml-auto flex items-center gap-2">
            <LanguageSwitcher />
            <span className="hidden text-sm text-slate-600 sm:inline">
              {user?.firstName} {user?.lastName}
            </span>
          </div>
        </header>
        <main className="p-4 sm:p-6 lg:p-8">{children}</main>
      </div>
    </div>
  );
}
