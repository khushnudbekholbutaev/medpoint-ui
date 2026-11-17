"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import { Heart, LogOut, Menu, Package, Search, Shield, ShoppingCart, User, X } from "lucide-react";
import { useAuth } from "@/lib/auth";
import { useI18n } from "@/lib/i18n";
import { useCart } from "@/lib/shop";
import LanguageSwitcher from "./LanguageSwitcher";
import Logo from "./Logo";

export default function Header() {
  const { t } = useI18n();
  const { isLoggedIn, isAdmin, user, logout } = useAuth();
  const { count } = useCart();
  const router = useRouter();
  const pathname = usePathname();
  const [query, setQuery] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);

  const onSearch = (e) => {
    e.preventDefault();
    const q = query.trim();
    router.push(q ? `/catalog?q=${encodeURIComponent(q)}` : "/catalog");
    setMenuOpen(false);
  };

  const navLink = (href, label) => (
    <Link
      href={href}
      onClick={() => setMenuOpen(false)}
      className={`rounded-lg px-3 py-2 text-sm font-medium transition ${
        pathname === href ? "text-emerald-700" : "text-slate-600 hover:text-slate-900"
      }`}
    >
      {label}
    </Link>
  );

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/70 bg-white/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center gap-4 px-4 sm:px-6">
        <Logo />

        <nav className="ml-4 hidden items-center lg:flex">
          {navLink("/", t("nav.home"))}
          {navLink("/catalog", t("nav.catalog"))}
        </nav>

        <form onSubmit={onSearch} className="mx-auto hidden max-w-md flex-1 md:block">
          <div className="relative">
            <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t("common.search")}
              className="w-full rounded-xl border-0 bg-slate-100 py-2.5 pl-10 pr-4 text-sm placeholder:text-slate-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
          </div>
        </form>

        <div className="ml-auto flex items-center gap-1 md:ml-0">
          <LanguageSwitcher />
          <IconLink href="/favorites" label={t("nav.favorites")} icon={Heart} />
          <IconLink href="/cart" label={t("nav.cart")} icon={ShoppingCart} badge={count} />

          {isLoggedIn ? (
            <div className="group relative hidden sm:block">
              <button className="flex items-center gap-2 rounded-xl px-2 py-1.5 hover:bg-slate-100">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-emerald-100 text-sm font-semibold text-emerald-700">
                  {(user?.firstName || "?").charAt(0).toUpperCase()}
                </span>
              </button>
              <div className="invisible absolute right-0 top-full w-56 pt-2 opacity-0 transition group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
                <div className="rounded-2xl border border-slate-100 bg-white p-2 shadow-lg">
                  {user && (
                    <div className="border-b border-slate-100 px-3 pb-2 pt-1">
                      <p className="text-sm font-semibold text-slate-900">
                        {user.firstName} {user.lastName}
                      </p>
                      <p className="text-xs text-slate-500">{user.phoneNumber}</p>
                    </div>
                  )}
                  <MenuItem href="/profile" icon={User} label={t("nav.profile")} />
                  <MenuItem href="/orders" icon={Package} label={t("nav.orders")} />
                  {isAdmin && <MenuItem href="/admin" icon={Shield} label={t("nav.admin")} />}
                  <button
                    onClick={() => {
                      logout();
                      router.push("/");
                    }}
                    className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm text-red-600 hover:bg-red-50"
                  >
                    <LogOut size={16} /> {t("nav.logout")}
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <Link
              href="/login"
              className="ml-1 hidden rounded-xl bg-emerald-600 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-700 sm:inline-flex"
            >
              {t("nav.login")}
            </Link>
          )}

          <button className="rounded-xl p-2 text-slate-600 hover:bg-slate-100 sm:hidden" onClick={() => setMenuOpen((o) => !o)} aria-label="menu">
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div className={`${menuOpen ? "block" : "hidden"} border-t border-slate-100 bg-white px-4 pb-4 sm:hidden`}>
        <form onSubmit={onSearch} className="pt-3">
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t("common.search")}
            className="w-full rounded-xl bg-slate-100 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
          />
        </form>
        <div className="mt-2 flex flex-col">
          {navLink("/", t("nav.home"))}
          {navLink("/catalog", t("nav.catalog"))}
          {isLoggedIn ? (
            <>
              {navLink("/orders", t("nav.orders"))}
              {navLink("/profile", t("nav.profile"))}
              {isAdmin && navLink("/admin", t("nav.admin"))}
              <button
                onClick={() => {
                  logout();
                  setMenuOpen(false);
                  router.push("/");
                }}
                className="rounded-lg px-3 py-2 text-left text-sm font-medium text-red-600"
              >
                {t("nav.logout")}
              </button>
            </>
          ) : (
            <>
              {navLink("/login", t("nav.login"))}
              {navLink("/register", t("nav.register"))}
            </>
          )}
        </div>
      </div>
    </header>
  );
}

function IconLink({ href, label, icon: Icon, badge }) {
  return (
    <Link href={href} className="relative rounded-xl p-2 text-slate-600 hover:bg-slate-100 hover:text-slate-900" aria-label={label} title={label}>
      <Icon size={22} />
      {badge > 0 && (
        <span className="absolute -right-0.5 -top-0.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-emerald-600 px-1 text-[11px] font-bold text-white">
          {badge > 99 ? "99+" : badge}
        </span>
      )}
    </Link>
  );
}

function MenuItem({ href, icon: Icon, label }) {
  return (
    <Link href={href} className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm text-slate-700 hover:bg-slate-50">
      <Icon size={16} /> {label}
    </Link>
  );
}
