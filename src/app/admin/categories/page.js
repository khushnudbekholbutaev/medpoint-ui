"use client";

import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { FolderPlus, Pencil, Plus, Trash2 } from "lucide-react";
import { api } from "@/lib/api";
import { useI18n } from "@/lib/i18n";
import { useAdminMutation } from "@/lib/useAdminMutation";
import PageHeader from "@/components/admin/PageHeader";
import { IconButton } from "@/components/admin/Table";
import { Button, EmptyState, ErrorState, Field, Input, Modal, Select, Spinner } from "@/components/ui";

/** Catalogs and the categories inside them, managed on one page. */
export default function AdminCategoriesPage() {
  const { t } = useI18n();
  const catalogs = useQuery({ queryKey: ["catalogs"], queryFn: api.catalogs });
  const categories = useQuery({ queryKey: ["categories"], queryFn: api.categories });
  const [dialog, setDialog] = useState(null); // { kind: "catalog"|"category", item?, catalogId? }

  const removeCatalog = useAdminMutation(api.deleteCatalog, ["catalogs", "categories"]);
  const removeCategory = useAdminMutation(api.deleteCategory, ["catalogs", "categories"]);
  const medCount = (categoryId) => categories.data?.find((c) => c.id === categoryId)?.medications?.length ?? 0;

  return (
    <div>
      <PageHeader
        title={`${t("admin.catalogs")} / ${t("admin.categories")}`}
        action={
          <Button onClick={() => setDialog({ kind: "catalog" })}>
            <FolderPlus size={16} /> {t("admin.newCatalog")}
          </Button>
        }
      />

      {catalogs.isLoading ? (
        <Spinner />
      ) : catalogs.isError ? (
        <ErrorState error={catalogs.error} onRetry={catalogs.refetch} />
      ) : catalogs.data.length === 0 ? (
        <EmptyState title={t("common.empty")} action={<Button onClick={() => setDialog({ kind: "catalog" })}>{t("admin.newCatalog")}</Button>} />
      ) : (
        <div className="grid gap-4 lg:grid-cols-2">
          {catalogs.data.map((catalog) => (
            <section key={catalog.id} className="rounded-2xl bg-white p-5 ring-1 ring-slate-100">
              <div className="mb-3 flex items-center justify-between gap-2">
                <h2 className="text-lg font-semibold text-slate-900">{catalog.catalogName}</h2>
                <div className="flex">
                  <IconButton icon={Plus} label={t("admin.newCategory")} onClick={() => setDialog({ kind: "category", catalogId: catalog.id })} />
                  <IconButton icon={Pencil} label={t("common.edit")} onClick={() => setDialog({ kind: "catalog", item: catalog })} />
                  <IconButton
                    icon={Trash2}
                    danger
                    label={t("common.delete")}
                    onClick={() => window.confirm(t("common.confirmDelete")) && removeCatalog.mutate(catalog.id)}
                  />
                </div>
              </div>
              <ul className="divide-y divide-slate-50">
                {catalog.categories?.map((c) => (
                  <li key={c.id} className="flex items-center justify-between gap-2 py-2 text-sm">
                    <span className="text-slate-700">
                      {c.categoryName} <span className="text-slate-400">({medCount(c.id)})</span>
                    </span>
                    <div className="flex">
                      <IconButton icon={Pencil} label={t("common.edit")} onClick={() => setDialog({ kind: "category", item: c })} />
                      <IconButton
                        icon={Trash2}
                        danger
                        label={t("common.delete")}
                        onClick={() => window.confirm(t("common.confirmDelete")) && removeCategory.mutate(c.id)}
                      />
                    </div>
                  </li>
                ))}
                {!catalog.categories?.length && <li className="py-3 text-sm text-slate-400">—</li>}
              </ul>
            </section>
          ))}
        </div>
      )}

      {dialog && <NameDialog dialog={dialog} catalogs={catalogs.data || []} onClose={() => setDialog(null)} />}
    </div>
  );
}

function NameDialog({ dialog, catalogs, onClose }) {
  const { t } = useI18n();
  const { kind, item } = dialog;
  const [name, setName] = useState(kind === "catalog" ? item?.catalogName || "" : item?.categoryName || "");
  const [catalogId, setCatalogId] = useState(dialog.catalogId || item?.catalogId || catalogs[0]?.id);

  const save = useAdminMutation(
    () => {
      if (kind === "catalog") return item ? api.updateCatalog(item.id, name) : api.createCatalog(name);
      return item ? api.updateCategory(item.id, name) : api.createCategory({ categoryName: name, catalogId: Number(catalogId) });
    },
    ["catalogs", "categories"],
    onClose
  );

  const title = kind === "catalog" ? (item ? t("common.edit") : t("admin.newCatalog")) : item ? t("common.edit") : t("admin.newCategory");

  return (
    <Modal open title={title} onClose={onClose}>
      <form
        className="space-y-4"
        onSubmit={(e) => {
          e.preventDefault();
          save.mutate();
        }}
      >
        <Field label={t("admin.name")}>
          <Input value={name} onChange={(e) => setName(e.target.value)} required autoFocus />
        </Field>
        {kind === "category" && !item && (
          <Field label={t("admin.catalog")}>
            <Select value={catalogId} onChange={(e) => setCatalogId(e.target.value)}>
              {catalogs.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.catalogName}
                </option>
              ))}
            </Select>
          </Field>
        )}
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
