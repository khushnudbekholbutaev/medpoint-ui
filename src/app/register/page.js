"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { api } from "@/lib/api";
import { useI18n } from "@/lib/i18n";
import { useErrorMessage } from "@/lib/shop";
import AuthCard from "@/components/AuthCard";
import { Button, Field, Input } from "@/components/ui";

const PHONE_RE = /^\+998\d{9}$/;

export default function RegisterPage() {
  const { t } = useI18n();
  const router = useRouter();
  const errorMessage = useErrorMessage();
  const [form, setForm] = useState({ firstName: "", lastName: "", phoneNumber: "+998", email: "", age: "", address: "", password: "" });
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState("");
  const [loading, setLoading] = useState(false);

  const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

  const validate = () => {
    const errs = {};
    ["firstName", "lastName", "phoneNumber", "password"].forEach((k) => {
      if (!form[k].trim()) errs[k] = t("errors.required");
    });
    const phone = form.phoneNumber.replace(/\s/g, "");
    if (!errs.phoneNumber && !PHONE_RE.test(phone)) errs.phoneNumber = t("errors.phone");
    if (!errs.password && form.password.length < 6) errs.password = t("errors.minPassword");
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    setServerError("");
    if (!validate()) return;
    setLoading(true);
    try {
      await api.register({ ...form, phoneNumber: form.phoneNumber.replace(/\s/g, ""), age: Number(form.age) || 0 });
      router.replace("/login?registered=1");
    } catch (err) {
      setServerError(errorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthCard
      title={t("auth.registerTitle")}
      text={t("auth.registerText")}
      footer={
        <>
          {t("auth.haveAccount")}{" "}
          <Link href="/login" className="font-semibold text-emerald-700 hover:text-emerald-800">
            {t("nav.login")}
          </Link>
        </>
      }
    >
      <form onSubmit={onSubmit} className="space-y-4" noValidate>
        <div className="grid grid-cols-2 gap-3">
          <Field label={t("auth.firstName")} error={errors.firstName}>
            <Input value={form.firstName} onChange={set("firstName")} autoComplete="given-name" />
          </Field>
          <Field label={t("auth.lastName")} error={errors.lastName}>
            <Input value={form.lastName} onChange={set("lastName")} autoComplete="family-name" />
          </Field>
        </div>
        <Field label={t("auth.phone")} error={errors.phoneNumber}>
          <Input type="tel" value={form.phoneNumber} onChange={set("phoneNumber")} placeholder="+998901234567" autoComplete="tel" />
        </Field>
        <div className="grid grid-cols-[1fr_96px] gap-3">
          <Field label={t("auth.email")}>
            <Input type="email" value={form.email} onChange={set("email")} autoComplete="email" />
          </Field>
          <Field label={t("auth.age")}>
            <Input type="number" min="1" max="120" value={form.age} onChange={set("age")} />
          </Field>
        </div>
        <Field label={t("auth.address")}>
          <Input value={form.address} onChange={set("address")} autoComplete="street-address" />
        </Field>
        <Field label={t("auth.password")} error={errors.password} hint={t("auth.passwordHint")}>
          <Input type="password" value={form.password} onChange={set("password")} autoComplete="new-password" />
        </Field>
        {serverError && <p className="rounded-xl bg-red-50 p-3 text-sm text-red-700">{serverError}</p>}
        <Button type="submit" loading={loading} className="w-full py-3">
          {t("auth.registerBtn")}
        </Button>
      </form>
    </AuthCard>
  );
}
