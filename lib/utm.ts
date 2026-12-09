// Campaign tracking for the forms: utm_source, utm_medium and utm_campaign are
// read from the current page URL. They're only kept for later pages (in
// sessionStorage) if the visitor has accepted cookies.
import { hasConsent } from "./consent";

export const UTM_FIELDS = ["utm_source", "utm_medium", "utm_campaign"] as const;
const STORAGE_KEY = "jspm_utm";

function fromUrl(): Record<string, string> {
  const params = new URLSearchParams(location.search);
  return Object.fromEntries(
    UTM_FIELDS.map((k) => [k, (params.get(k) ?? "").slice(0, 200)]).filter(([, v]) => v),
  );
}

// Saves campaign details from the current URL, if the visitor has accepted.
export function rememberUtm() {
  if (!hasConsent()) return;
  const current = fromUrl();
  if (!Object.keys(current).length) return;
  try {
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(current));
  } catch {}
}

export function forgetUtm() {
  try {
    sessionStorage.removeItem(STORAGE_KEY);
  } catch {}
}

// Values for the hidden form fields (empty strings when there's no campaign).
export function utmValues(): Record<(typeof UTM_FIELDS)[number], string> {
  let values = fromUrl();
  if (!Object.keys(values).length && hasConsent()) {
    try {
      values = JSON.parse(sessionStorage.getItem(STORAGE_KEY) ?? "{}");
    } catch {}
  }
  return {
    utm_source: values.utm_source ?? "",
    utm_medium: values.utm_medium ?? "",
    utm_campaign: values.utm_campaign ?? "",
  };
}
