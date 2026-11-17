"use client";

import { Suspense, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { ApiError } from "@/lib/api";
import { useAuth } from "@/lib/auth";
import { useI18n } from "@/lib/i18n";
import { useErrorMessage } from "@/lib/shop";
import AuthCard from "@/components/AuthCard";
import { Button, Field, Input, Spinner } from "@/components/ui";

export default function LoginPage() {
  return (
    <Suspense fallback={<Spinner />}>
      <Login />
    </Suspense>
  );
}

function Login() {
  const { t } = useI18n();
  const { login } = useAuth();
  const router = useRouter();
  const params = useSearchParams();
  const errorMessage = useErrorMessage();
  const [phone, setPhone] = useState("+998");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const onSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const result = await login(phone.replace(/\s/g, ""), password);
      const next = params.get("next");
      router.replace(next && next.startsWith("/") ? next : result.role === "Admin" ? "/admin" : "/");
    } catch (err) {
      setError(err instanceof ApiError && err.status === 401 ? t("auth.wrong") : errorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthCard
      title={t("auth.loginTitle")}
      text={t("auth.loginText")}
      footer={
        <>
          {t("auth.noAccount")}{" "}
          <Link href="/register" className="font-semibold text-emerald-700 hover:text-emerald-800">
            {t("nav.register")}
          </Link>
        </>
      }
    >
      {params.get("registered") && <p className="mb-4 rounded-xl bg-emerald-50 p-3 text-sm text-emerald-800">{t("auth.registered")}</p>}
      <form onSubmit={onSubmit} className="space-y-4">
        <Field label={t("auth.phone")}>
          <Input type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="+998901234567" autoComplete="tel" required />
        </Field>
        <Field label={t("auth.password")}>
          <Input type="password" value={password} onChange={(e) => setPassword(e.target.value)} autoComplete="current-password" required />
        </Field>
        {error && <p className="rounded-xl bg-red-50 p-3 text-sm text-red-700">{error}</p>}
        <Button type="submit" loading={loading} className="w-full py-3">
          {t("auth.loginBtn")}
        </Button>
      </form>
    </AuthCard>
  );
}
