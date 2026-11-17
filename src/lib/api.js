import { API_URL, TOKEN_KEY } from "./config";

export class ApiError extends Error {
  constructor(status, message, details) {
    super(message);
    this.status = status;
    this.details = details;
  }
}

function getToken() {
  if (typeof window === "undefined") return null;
  try {
    return window.localStorage.getItem(TOKEN_KEY);
  } catch {
    return null;
  }
}

/**
 * Calls the API and returns the useful part of the answer.
 * Most endpoints wrap results as { statusCode, message, data }; some (cart,
 * favorites, auth) return the object directly. Both shapes are handled.
 * Pass `raw: true` to get { data, message, headers } instead.
 */
export async function request(path, { method = "GET", body, form, query, raw = false } = {}) {
  const url = new URL(`${API_URL}/api/${path.replace(/^\//, "")}`);
  if (query) {
    Object.entries(query).forEach(([k, v]) => {
      if (v !== undefined && v !== null && v !== "") url.searchParams.set(k, v);
    });
  }

  const headers = {};
  const token = getToken();
  if (token) headers.Authorization = `Bearer ${token}`;

  let payload;
  if (form) {
    payload = toFormData(form);
  } else if (body !== undefined) {
    headers["Content-Type"] = "application/json";
    payload = JSON.stringify(body);
  }

  let res;
  try {
    res = await fetch(url, { method, headers, body: payload });
  } catch {
    throw new ApiError(0, "network");
  }

  const text = await res.text();
  let json = null;
  try {
    json = text ? JSON.parse(text) : null;
  } catch {
    json = text;
  }

  if (!res.ok) {
    if (res.status === 401 && typeof window !== "undefined") {
      window.dispatchEvent(new Event("medpoint:unauthorized"));
    }
    // FluentValidation errors come back as an array of { errorMessage }.
    const message = Array.isArray(json)
      ? json.map((e) => e.errorMessage || e.ErrorMessage).join(", ")
      : json?.errors
        ? Object.values(json.errors).flat().join(", ")
        : json?.message || json?.title || res.statusText;
    throw new ApiError(res.status, message, json);
  }

  const isWrapped = json && typeof json === "object" && !Array.isArray(json) && "statusCode" in json && "data" in json;
  const data = isWrapped ? json.data : json;
  if (raw) return { data, message: isWrapped ? json.message : undefined, headers: res.headers };
  return data;
}

function toFormData(obj) {
  const fd = new FormData();
  Object.entries(obj).forEach(([k, v]) => {
    if (v === undefined || v === null || v === "") return;
    fd.append(k, v);
  });
  return fd;
}

// ---------- Endpoints ----------

export const api = {
  // Auth & users
  login: (phone, password) => request("Auth/Authenticate", { method: "POST", body: { phone, password } }),
  register: (dto) => request("User", { method: "POST", body: dto }),
  me: () => request("User/me"),
  updateUser: (id, dto) => request(`User/${id}`, { method: "PUT", body: dto }),
  users: () => request("User"),
  deleteUser: (id) => request(`User/${id}`, { method: "DELETE" }),

  // Catalogs & categories
  catalogs: () => request("Catalog"),
  createCatalog: (catalogName) => request("Catalog", { method: "POST", body: { catalogName } }),
  updateCatalog: (id, catalogName) => request(`Catalog/${id}`, { method: "PUT", body: { catalogName } }),
  deleteCatalog: (id) => request(`Catalog/${id}`, { method: "DELETE" }),
  categories: () => request("Category"),
  createCategory: (dto) => request("Category", { method: "POST", body: dto }),
  updateCategory: (id, categoryName) => request(`Category/${id}`, { method: "PUT", body: { categoryName } }),
  deleteCategory: (id) => request(`Category/${id}`, { method: "DELETE" }),

  // Medications
  medications: async ({ page = 1, size = 12 } = {}) => {
    const { data, message, headers } = await request("Medication/paged", {
      query: { PageIndex: page, PageSize: size },
      raw: true,
    });
    return { items: data || [], ...pagination(headers, message, size) };
  },
  medicationsByCategory: async (categoryId, { page = 1, size = 12 } = {}) => {
    const { data, headers } = await request(`Medication/category/${categoryId}`, {
      query: { PageIndex: page, PageSize: size },
      raw: true,
    });
    return { items: data || [], ...pagination(headers, null, size) };
  },
  searchMedications: async (name, { page = 1, size = 12 } = {}) => {
    const { data, headers } = await request("Medication/name", {
      query: { name, PageIndex: page, PageSize: size },
      raw: true,
    });
    return { items: data || [], ...pagination(headers, null, size) };
  },
  medication: (id) => request(`Medication/${id}`),
  createMedication: (form) => request("Medication", { method: "POST", form }),
  updateMedication: (id, form) => request(`Medication/${id}`, { method: "PUT", form }),
  deleteMedication: (id) => request(`Medication/${id}`, { method: "DELETE" }),
  mostLiked: () => request("Favorite/MostLiked"),

  // Banners
  banners: () => request("Banner"),
  createBanner: (form) => request("Banner", { method: "POST", form }),
  updateBanner: (id, form) => request(`Banner/${id}`, { method: "PUT", form }),
  deleteBanner: (id) => request(`Banner/${id}`, { method: "DELETE" }),

  // Cart
  cart: () => request("CartItem/my"),
  addToCart: (medicationId) => request("CartItem", { method: "POST", body: { medicationId } }),
  changeCartCount: (medicationId, isIncreasing) =>
    request("CartItem", { method: "PUT", body: { medicationId }, query: { isIncreasing } }),
  removeFromCart: (id) => request("CartItem", { method: "DELETE", query: { id } }),

  // Favorites
  favorites: () => request("Favorite/my"),
  addFavorite: (medicationId) => request("Favorite", { method: "POST", body: { medicationId } }),
  removeFavorite: (medicationId) => request(`Favorite/medication/${medicationId}`, { method: "DELETE" }),

  // Orders & payments
  myOrders: () => request("Order/my"),
  allOrders: () => request("Order"),
  order: (id) => request(`Order/${id}`),
  checkout: () => request("Order/checkout", { method: "POST" }),
  cancelOrder: (id) => request(`Order/${id}`, { method: "DELETE" }),
  pay: (orderId, paymentMethod) => request("Payment", { method: "POST", body: { orderId, paymentMethod } }),
  payments: () => request("Payment"),
};

function pagination(headers, message, size) {
  try {
    const p = JSON.parse(headers.get("X-Pagination"));
    if (p) return { page: p.CurrentPage, totalPages: Math.max(1, p.TotalPages), total: p.TotalCount };
  } catch {
    /* header missing */
  }
  const total = Number(message);
  return Number.isFinite(total) ? { total, totalPages: Math.max(1, Math.ceil(total / size)) } : { totalPages: 1 };
}
