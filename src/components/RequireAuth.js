"use client";

import { useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import { useAuth } from "@/lib/auth";
import { Spinner } from "./ui";

/** Sends visitors who are not signed in to the login page. */
export default function RequireAuth({ children }) {
  const { ready, isLoggedIn } = useAuth();
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    if (ready && !isLoggedIn) router.replace(`/login?next=${encodeURIComponent(pathname)}`);
  }, [ready, isLoggedIn, router, pathname]);

  if (!ready || !isLoggedIn) return <Spinner />;
  return children;
}
