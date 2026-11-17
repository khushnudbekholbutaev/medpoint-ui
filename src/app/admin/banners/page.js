"use client";

import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Pencil, Plus, Trash2 } from "lucide-react";
import { api } from "@/lib/api";
import { fallbackImage, imageUrl } from "@/lib/config";
import { useI18n } from "@/lib/i18n";
import { useAdminMutation } from "@/lib/useAdminMutation";
import PageHeader from "@/components/admin/PageHeader";
import { IconButton } from "@/components/admin/Table";
import { Button, EmptyState, ErrorState, Field, Input, Modal, Select, Spinner, Textarea } from "@/components/ui";

export default function AdminBannersPage() {
  const { t } = useI18n();
  const banners = useQuery({ queryKey: ["banners"], queryFn: api.banners });
  const categories = useQuery({ queryKey: ["categories"], queryFn: api.categories });
  const [editing, setEditing] = useState(null);
  const remove = useAdminMutation(api.deleteBanner, ["banners"]);

  return (
    <div>
      <PageHeader
        title={t("admin.banners")}
        action={
          <Button onClick={() => setEditing({})}>
            <Plus size={16} /> {t("admin.newBanner")}
          </Button>
        }
      />
      {banners.isLoading ? (
        <Spinner />
      ) : banners.isError ? (
        <ErrorState error={banners.error} onRetry={banners.refetch} />
      ) : banners.data.length === 0 ? (
        <EmptyState title={t("common.empty")} />
      ) : (
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {banners.data.map((b) => (
            <div key={b.id} className="overflow-hidden rounded-2xl bg-white ring-1 ring-slate-100">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img onError={fallbackImage} src={imageUrl(b.imageUrl)} alt="" className="aspect-[2/1] w-full bg-slate-100 object-cover" />
              <div className="flex items-start justify-between gap-2 p-4">
                <div className="min-w-0">
                  <p className="font-semibold text-slate-900">{b.title}</p>
                  <p className="line-clamp-2 text-sm text-slate-500">{b.description}</p>
                </div>
                <div className="flex shrink-0">
                  <IconButton icon={Pencil} label={t("common.edit")} onClick={() => setEditing(b)} />
                  <IconButton icon={Trash2} danger label={t("common.delete")} onClick={() => window.confirm(t("common.confirmDelete")) && remove.mutate(b.id)} />
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
      {editing && <BannerForm banner={editing} categories={categories.data || []} onClose={() => setEditing(null)} />}
    </div>
  );
}

function BannerForm({ banner, categories, onClose }) {
  const { t } = useI18n();
  const isNew = !banner.id;
  const firstCategory = categories[0];
  const [form, setForm] = useState({
    Title: banner.title || "",
    Description: banner.description || "",
    CategoryId: banner.categoryId || firstCategory?.id || "",
    MedicationId: banner.medicationId || firstCategory?.medications?.[0]?.id || "",
    Image: null,
  });
  const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));
  const medsInCategory = categories.find((c) => String(c.id) === String(form.CategoryId))?.medications || [];

  const save = useAdminMutation(
    () =>
      isNew
        ? api.createBanner(form)
        : api.updateBanner(banner.id, { Title: form.Title, Description: form.Description, Image: form.Image }),
    ["banners"],
    onClose
  );

  return (
    <Modal open title={isNew ? t("admin.newBanner") : t("common.edit")} onClose={onClose}>
      <form
        className="space-y-4"
        onSubmit={(e) => {
          e.preventDefault();
          save.mutate();
        }}
      >
        <Field label={t("admin.bannerTitle")}>
          <Input value={form.Title} onChange={set("Title")} required />
        </Field>
        <Field label={t("admin.bannerDescription")}>
          <Textarea rows={3} value={form.Description} onChange={set("Description")} />
        </Field>
        {isNew && (
          <div className="grid grid-cols-2 gap-3">
            <Field label={t("admin.category")}>
              <Select
                value={form.CategoryId}
                onChange={(e) => {
                  const c = categories.find((x) => String(x.id) === e.target.value);
                  setForm((f) => ({ ...f, CategoryId: e.target.value, MedicationId: c?.medications?.[0]?.id || "" }));
                }}
                required
              >
                {categories.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.categoryName}
                  </option>
                ))}
              </Select>
            </Field>
            <Field label={t("admin.medication")}>
              <Select value={form.MedicationId} onChange={set("MedicationId")} required>
                {medsInCategory.map((m) => (
                  <option key={m.id} value={m.id}>
                    {m.medicationName}
                  </option>
                ))}
              </Select>
            </Field>
          </div>
        )}
        <Field label={t("admin.image")} hint={isNew ? undefined : t("admin.imageKeep")}>
          <input
            type="file"
            accept="image/*"
            required={isNew}
            onChange={(e) => setForm((f) => ({ ...f, Image: e.target.files?.[0] || null }))}
            className="block w-full text-sm text-slate-600 file:mr-3 file:rounded-lg file:border-0 file:bg-emerald-50 file:px-3 file:py-2 file:text-sm file:font-semibold file:text-emerald-700"
          />
        </Field>
        <div className="flex justify-end gap-2">
          <Button type="button" variant="secondary" onClick={onClose}>
            {t("common.cancel")}
          </Button>
          <Button type="submit" loading={save.isPending}>
            {t("common.save")}
          </Button>
        </div>
      </form>
    </Modal>
  );
}
