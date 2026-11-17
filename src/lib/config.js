// Base URL of the MedPoint API (the ASP.NET backend).
// docker-compose exposes it on port 8081; override with NEXT_PUBLIC_API_URL.
export const API_URL = (process.env.NEXT_PUBLIC_API_URL || "http://localhost:8081").replace(/\/$/, "");

export const TOKEN_KEY = "medpoint.token";
export const LANG_KEY = "medpoint.lang";

/** Full URL for an image path returned by the API, e.g. "/images/abc.png". */
export function imageUrl(path) {
  if (!path) return "/placeholder.svg";
  if (/^https?:\/\//.test(path)) return path;
  return `${API_URL}${path.startsWith("/") ? "" : "/"}${path}`;
}

/** <img onError> handler: show the placeholder when an image file is missing. */
export function fallbackImage(e) {
  if (!e.currentTarget.src.endsWith("/placeholder.svg")) e.currentTarget.src = "/placeholder.svg";
}
