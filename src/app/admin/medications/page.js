"use client";

import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Pencil, Plus, Trash2 } from "lucide-react";
import { api } from "@/lib/api";
import { fallbackImage, imageUrl } from "@/lib/config";
import { formatPrice, MedicationStatus, PrescriptionType } from "@/lib/format";
import { useI18n } from "@/lib/i18n";
import { useAdminMutation } from "@/lib/useAdminMutation";
import PageHeader from "@/components/admin/PageHeader";
import { IconButton, RowActions, Table, Td } from "@/components/admin/Table";
import { Badge, Button, ErrorState, Field, Input, Modal, Pagination, Select, Spinner, Textarea } from "@/components/ui";

const PAGE_SIZE = 20;
const statusColor = { 0: "slate", 1: "green", 2: "red" };

export default function AdminMedicationsPage() {
  const { t, lang } = useI18n();
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [editing, setEditing] = useState(null); // null | {} (new) | medication

  const meds = useQuery({
    queryKey: ["medications", "admin", page, search],
    queryFn: () => (search ? api.searchMedications(search, { page, size: PAGE_SIZE }) : api.medications({ page, size: PAGE_SIZE })),
    placeholderData: (prev) => prev,
  });
  const categories = useQuery({ queryKey: ["categories"], queryFn: api.categories });
  const categoryName = (id) => categories.data?.find((c) => c.id === id)?.categoryName || "—";

  const remove = useAdminMutation(api.deleteMedication, ["medications", "categories"]);

  return (
    <div>
      <PageHeader
        title={t("admin.medications")}
        action={
          <Button onClick={() => setEditing({})}>
            <Plus size={16} /> {t("admin.newMedication")}
          </Button>
        }
      />
      <div className="mb-4 max-w-sm">
        <Input
          placeholder={t("common.search")}
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setPage(1);
          }}
        />
      </div>

      {meds.isLoading ? (
        <Spinner />
      ) : meds.isError ? (
        <ErrorState error={meds.error} onRetry={meds.refetch} />
      ) : (
        <>
          <Table head={[t("admin.name"), t("admin.category"), t("med.price"), t("admin.quantity"), t("admin.status"), t("common.actions")]}>
            {meds.data.items.map((m) => (
              <tr key={m.id} className="hover:bg-slate-50/60">
                <Td>
                  <div className="flex items-center gap-3">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img onError={fallbackImage} src={imageUrl(m.imageUrl)} alt="" className="h-10 w-10 rounded-lg bg-slate-50 object-contain p-1" />
                    <div>
                      <p className="font-medium text-slate-900">{m.medicationName}</p>
                      <p className="text-xs text-slate-500">
                        {m.producer}
                        {m.type === PrescriptionType.Prescription && " · Rx"}
                      </p>
                    </div>
                  </div>
                </Td>
                <Td>{categoryName(m.categoryId)}</Td>
                <Td className="whitespace-nowrap font-medium">{formatPrice(m.price, lang)}</Td>
                <Td>{m.quantity}</Td>
                <Td>
                  <Badge color={statusColor[m.status]}>{t(`med.status.${m.status}`)}</Badge>
                </Td>
                <Td>
                  <RowActions>
                    <IconButton icon={Pencil} label={t("common.edit")} onClick={() => setEditing(m)} />
                    <IconButton
                      icon={Trash2}
                      danger
                      label={t("common.delete")}
                      onClick={() => window.confirm(t("common.confirmDelete")) && remove.mutate(m.id)}
                    />
                  </RowActions>
                </Td>
              </tr>
            ))}
          </Table>
          {meds.data.items.length === 0 && <p className="py-10 text-center text-sm text-slate-400">{t("common.empty")}</p>}
          <Pagination page={page} totalPages={meds.data.totalPages} onChange={setPage} />
        </>
      )}

      {editing && <MedicationForm medication={editing} categories={categories.data || []} onClose={() => setEditing(null)} />}
    </div>
  );
}

function MedicationForm({ medication, categories, onClose }) {
  const { t } = useI18n();
  const isNew = !medication.id;
  const [form, setForm] = useState({
    MedicationName: medication.medicationName || "",
    Description: medication.description || "",
    Producer: medication.producer || "",
    Price: medication.price ?? "",
    Quantity: medication.quantity ?? "",
    ExpiryDuration: 365,
    CategoryId: medication.categoryId || categories[0]?.id || "",
    Status: medication.status ?? MedicationStatus.Active,
    Type: medication.type ?? PrescriptionType.NonPrescription,
    Image: null,
  });
  const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

  const save = useAdminMutation(
    () => {
      if (isNew) return api.createMedication(form);
      // The update endpoint accepts only these fields.
      const { MedicationName, Description, Quantity, Price, Image, Status } = form;
      return api.updateMedication(medication.id, { MedicationName, Description, Quantity, Price, Image, Status });
    },
    ["medications", "categories", "medication"],
    onClose
  );

  return (
    <Modal open title={isNew ? t("admin.newMedication") : t("admin.editMedication")} onClose={onClose}>
      <form
        className="space-y-4"
        onSubmit={(e) => {
          e.preventDefault();
          save.mutate();
        }}
      >
        <Field label={t("admin.name")}>
          <Input value={form.MedicationName} onChange={set("MedicationName")} required />
        </Field>
        {isNew && (
          <Field label={t("med.producer")}>
            <Input value={form.Producer} onChange={set("Producer")} required />
          </Field>
        )}
        <div className="grid grid-cols-2 gap-3">
          <Field label={`${t("med.price")} (so'm)`}>
            <Input type="number" min="0" step="100" value={form.Price} onChange={set("Price")} required />
          </Field>
          <Field label={t("admin.quantity")}>
            <Input type="number" min="0" value={form.Quantity} onChange={set("Quantity")} required />
          </Field>
        </div>
        {isNew && (
          <div className="grid grid-cols-2 gap-3">
            <Field label={t("admin.category")}>
              <Select value={form.CategoryId} onChange={set("CategoryId")} required>
                {categories.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.categoryName}
                  </option>
                ))}
              </Select>
            </Field>
            <Field label={t("admin.expiryDays")}>
              <Input type="number" min="1" value={form.ExpiryDuration} onChange={set("ExpiryDuration")} required />
            </Field>
          </div>
        )}
        <div className="grid grid-cols-2 gap-3">
          <Field label={t("admin.status")}>
            <Select value={form.Status} onChange={set("Status")}>
              {[0, 1, 2].map((s) => (
                <option key={s} value={s}>
                  {t(`med.status.${s}`)}
                </option>
              ))}
            </Select>
          </Field>
          {isNew && (
            <Field label={t("admin.type")}>
              <Select value={form.Type} onChange={set("Type")}>
                <option value={0}>{t("med.noPrescription")}</option>
                <option value={1}>{t("med.prescription")}</option>
              </Select>
            </Field>
          )}
        </div>
        <Field label={t("med.description")}>
          <Textarea value={form.Description} onChange={set("Description")} />
        </Field>
        <Field label={t("admin.image")} hint={isNew ? undefined : t("admin.imageKeep")}>
          <input
            type="file"
            accept="image/*"
            required={isNew}
            onChange={(e) => setForm((f) => ({ ...f, Image: e.target.files?.[0] || null }))}
            className="block w-full text-sm text-slate-600 file:mr-3 file:rounded-lg file:border-0 file:bg-emerald-50 file:px-3 file:py-2 file:text-sm file:font-semibold file:text-emerald-700 hover:file:bg-emerald-100"
          />
        </Field>
        {isNew && categories.length === 0 && <p className="rounded-xl bg-amber-50 p-3 text-sm text-amber-800">{t("admin.newCategory")} →</p>}
        <div className="flex justify-end gap-2 pt-2">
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
