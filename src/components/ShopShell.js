"use client";

import { usePathname } from "next/navigation";
import Footer from "./Footer";
import Header from "./Header";

/** Shop header/footer everywhere except the admin panel, which has its own layout. */
export default function ShopShell({ children }) {
  const pathname = usePathname();
  if (pathname.startsWith("/admin")) return children;
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  );
}
