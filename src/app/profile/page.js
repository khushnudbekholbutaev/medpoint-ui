"use client";

import { useEffect, useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { api } from "@/lib/api";
import { useAuth } from "@/lib/auth";
import { useI18n } from "@/lib/i18n";
import { useErrorMessage } from "@/lib/shop";
import { useToast } from "@/lib/toast";
import RequireAuth from "@/components/RequireAuth";
import { Button, Field, Input, Spinner } from "@/components/ui";

export default function ProfilePage() {
  return (
    <RequireAuth>
      <Profile />
    </RequireAuth>
  );
}

function Profile() {
  const { t } = useI18n();
  const { user } = useAuth();
  const qc = useQueryClient();
  const toast = useToast();
  const errorMessage = useErrorMessage();
  const [form, setForm] = useState(null);

  useEffect(() => {
    if (user && !form) setForm({ firstName: user.firstName || "", lastName: user.lastName || "", address: user.address || "" });
  }, [user, form]);

  const save = useMutation({
    mutationFn: () => api.updateUser(user.id, form),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["me"] });
      toast(t("common.saved"));
    },
    onError: (err) => toast(errorMessage(err), "error"),
  });

  if (!user || !form) return <Spinner />;
  const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

  return (
    <div className="mx-auto max-w-2xl px-4 py-8 sm:px-6">
      <h1 className="mb-6 text-3xl font-bold tracking-tight text-slate-900">{t("profile.title")}</h1>
      <div className="rounded-2xl bg-white p-6">
        <div className="mb-6 flex items-center gap-4">
          <span className="flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 text-xl font-bold text-emerald-700">
            {user.firstName?.charAt(0).toUpperCase()}
          </span>
          <div>
            <p className="text-lg font-semibold text-slate-900">
              {user.firstName} {user.lastName}
            </p>
            <p className="text-sm text-slate-500">{user.email}</p>
          </div>
        </div>
        <form
          className="space-y-4"
          onSubmit={(e) => {
            e.preventDefault();
            save.mutate();
          }}
        >
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label={t("auth.firstName")}>
              <Input value={form.firstName} onChange={set("firstName")} required />
            </Field>
            <Field label={t("auth.lastName")}>
              <Input value={form.lastName} onChange={set("lastName")} required />
            </Field>
          </div>
          <Field label={t("auth.phone")} hint={t("profile.phoneLocked")}>
            <Input value={user.phoneNumber} disabled />
          </Field>
          <Field label={t("auth.address")}>
            <Input value={form.address} onChange={set("address")} />
          </Field>
          <div className="flex justify-end">
            <Button type="submit" loading={save.isPending}>
              {t("common.save")}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
