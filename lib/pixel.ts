// Meta Pixel, loaded only after the visitor accepts cookies. No advanced
// matching and no personal data is ever passed to Meta: events carry only the
// form name and, for the Property MOT, the guide price.
import { hasConsent } from "./consent";

export const META_PIXEL_ID = "1055843787533896";

type Fbq = ((...args: unknown[]) => void) & {
  callMethod?: (...args: unknown[]) => void;
  queue: unknown[];
  push: Fbq;
  loaded: boolean;
  version: string;
};

declare global {
  interface Window {
    fbq?: Fbq;
    _fbq?: Fbq;
  }
}

let loaded = false;

export function loadPixel() {
  if (loaded || typeof window === "undefined" || !hasConsent()) return;
  loaded = true;
  if (!window.fbq) {
    // Meta's standard base code, unchanged apart from formatting.
    const n = function (...args: unknown[]) {
      if (n.callMethod) n.callMethod(...args);
      else n.queue.push(args);
    } as Fbq;
    window.fbq = n;
    if (!window._fbq) window._fbq = n;
    n.push = n;
    n.loaded = true;
    n.version = "2.0";
    n.queue = [];
    const t = document.createElement("script");
    t.async = true;
    t.src = "https://connect.facebook.net/en_US/fbevents.js";
    const s = document.getElementsByTagName("script")[0];
    s.parentNode?.insertBefore(t, s);
  }
  const fbq = window.fbq;
  fbq("consent", "grant");
  // Stops the pixel collecting extra page data on its own (automatic events).
  fbq("set", "autoConfig", false, META_PIXEL_ID);
  fbq("init", META_PIXEL_ID);
  fbq("track", "PageView");
}

// Sends a conversion event, only if the visitor has accepted cookies.
export function trackEvent(name: string, params: Record<string, string | number>) {
  if (!hasConsent()) return;
  loadPixel();
  window.fbq?.("track", name, params);
}

// Called when someone changes their choice to Reject.
export function stopPixel() {
  window.fbq?.("consent", "revoke");
  const host = location.hostname;
  const domains = ["", host, `.${host}`, `.${host.split(".").slice(-2).join(".")}`];
  for (const name of ["_fbp", "_fbc"]) {
    for (const domain of domains) {
      document.cookie = `${name}=; Max-Age=0; Path=/${domain ? `; Domain=${domain}` : ""}`;
    }
  }
}
