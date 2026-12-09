// Cookie consent (UK PECR/GDPR). The visitor's choice is kept in one essential
// first-party cookie for 6 months. Nothing non-essential runs until "accepted".

export type Consent = "accepted" | "rejected";

const COOKIE = "jspm_consent";
const SIX_MONTHS = 60 * 60 * 24 * 182;
export const CONSENT_EVENT = "jspm:consent-change";
export const OPEN_SETTINGS_EVENT = "jspm:open-cookie-settings";

export function getConsent(): Consent | null {
  if (typeof document === "undefined") return null;
  const match = document.cookie.match(/(?:^|;\s*)jspm_consent=(accepted|rejected)/);
  return (match?.[1] as Consent) ?? null;
}

export const hasConsent = () => getConsent() === "accepted";

export function setConsent(value: Consent) {
  const secure = location.protocol === "https:" ? "; Secure" : "";
  document.cookie = `${COOKIE}=${value}; Max-Age=${SIX_MONTHS}; Path=/; SameSite=Lax${secure}`;
  window.dispatchEvent(new CustomEvent(CONSENT_EVENT, { detail: value }));
}

export const openCookieSettings = () => window.dispatchEvent(new Event(OPEN_SETTINGS_EVENT));
