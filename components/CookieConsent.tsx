"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { OPEN_SETTINGS_EVENT, getConsent, setConsent, type Consent } from "@/lib/consent";
import { loadPixel, stopPixel } from "@/lib/pixel";
import { forgetUtm, rememberUtm } from "@/lib/utm";

// Cookie banner: shown until the visitor chooses, and reopened from the
// "Cookie settings" link in the footer.
export default function CookieConsent() {
  const [open, setOpen] = useState(false);
  const [current, setCurrent] = useState<Consent | null>(null);
  const ref = useRef<HTMLElement>(null);
  const returnFocus = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const choice = getConsent();
    setCurrent(choice);
    if (choice === "accepted") {
      loadPixel();
      rememberUtm();
    }
    if (!choice) setOpen(true);

    const reopen = () => {
      returnFocus.current = document.activeElement as HTMLElement | null;
      setCurrent(getConsent());
      setOpen(true);
      requestAnimationFrame(() => ref.current?.querySelector("button")?.focus());
    };
    window.addEventListener(OPEN_SETTINGS_EVENT, reopen);
    return () => window.removeEventListener(OPEN_SETTINGS_EVENT, reopen);
  }, []);

  // Reserve space at the bottom of the page so the banner never covers content.
  useEffect(() => {
    const root = document.documentElement;
    if (!open || !ref.current) {
      root.style.removeProperty("--consent-h");
      return;
    }
    const el = ref.current;
    const update = () => root.style.setProperty("--consent-h", `${el.offsetHeight}px`);
    update();
    const observer = new ResizeObserver(update);
    observer.observe(el);
    return () => {
      observer.disconnect();
      root.style.removeProperty("--consent-h");
    };
  }, [open]);

  function choose(value: Consent) {
    setConsent(value);
    setCurrent(value);
    if (value === "accepted") {
      loadPixel();
      rememberUtm();
    } else {
      stopPixel();
      forgetUtm();
    }
    setOpen(false);
    returnFocus.current?.focus();
    returnFocus.current = null;
  }

  if (!open) return null;

  return (
    <section ref={ref} className="consent" role="region" aria-label="Cookie preferences">
      <div className="consent__inner">
        <p className="consent__text">
          We use essential cookies to make this site work. With your permission, we&apos;d also
          like to use Meta (Facebook) cookies to see how our ads perform.{" "}
          <Link href="/cookies/">Read about our cookies</Link>.
          {current && (
            <span className="consent__current">
              {" "}
              Your current choice: {current === "accepted" ? "Accepted" : "Rejected"}.
            </span>
          )}
        </p>
        <div className="consent__actions">
          <button type="button" className="consent__btn consent__btn--accept" onClick={() => choose("accepted")}>
            Accept
          </button>
          <button type="button" className="consent__btn consent__btn--reject" onClick={() => choose("rejected")}>
            Reject
          </button>
        </div>
      </div>
    </section>
  );
}
