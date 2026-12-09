"use client";

import { openCookieSettings } from "@/lib/consent";

export default function CookieSettingsLink() {
  return (
    <button type="button" className="footer__link-button" onClick={openCookieSettings}>
      Cookie settings
    </button>
  );
}
