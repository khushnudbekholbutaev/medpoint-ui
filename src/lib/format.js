
export function formatPrice(value, lang = "uz") {
  const n = Number(value || 0);
  const formatted = new Intl.NumberFormat("ru-RU", { maximumFractionDigits: 0 }).format(n);
  const currency = { uz: "so'm", ru: "сум", en: "UZS" }[lang] || "so'm";
  return `${formatted} ${currency}`;
}

export function formatDate(value, lang = "uz") {
  if (!value) return "";
  return new Intl.DateTimeFormat(lang === "en" ? "en-GB" : "ru-RU", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(value));
}

// Enum values as the API sends them (numbers).
export const MedicationStatus = { Inactive: 0, Active: 1, Soldout: 2 };
export const PrescriptionType = { NonPrescription: 0, Prescription: 1 };
export const UserStatus = { Admin: 1, Customer: 2 };
