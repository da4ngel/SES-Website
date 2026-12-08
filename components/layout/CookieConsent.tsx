"use client";

import { useSyncExternalStore } from "react";
import Link from "next/link";
import { AnimatePresence, m } from "motion/react";
import { GlassPanel } from "@/components/ui/GlassPanel";
import { Button } from "@/components/ui/Button";
import { ease } from "@/lib/motion";
import { CONSENT_KEY, setAnalyticsConsent, type Consent } from "@/lib/analytics";

/**
 * Cookie consent for GA4 (Google Consent Mode v2).
 * Only rendered when NEXT_PUBLIC_GA_MEASUREMENT_ID is set (see app/layout.tsx):
 * with no analytics there are no tracking cookies, so there is nothing to ask.
 *
 * Analytics storage defaults to "denied" in the GA init script; this banner is the
 * only thing that flips it to "granted". The choice lives in localStorage under CONSENT_KEY.
 *
 * Motion (animate skill): first-visit only, so a standard entrance is fine.
 * Rises from its own bottom edge, leaves the same way. 240ms strong ease-out.
 * Under reduced motion, MotionConfig drops the transform and keeps the fade.
 */
// localStorage as an external store: no setState-in-effect, and the server
// snapshot ("ssr") keeps the banner out of the static HTML so it never flashes
// for visitors who already chose.
const listeners = new Set<() => void>();
const subscribe = (cb: () => void) => {
  listeners.add(cb);
  return () => listeners.delete(cb);
};
const getSnapshot = () => {
  try {
    return localStorage.getItem(CONSENT_KEY) ?? "";
  } catch {
    return "blocked"; // Storage blocked: stay closed, analytics stays denied.
  }
};
const getServerSnapshot = () => "ssr";

export function CookieConsent() {
  const stored = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const open = stored === "";

  const choose = (value: Consent) => {
    setAnalyticsConsent(value);
    listeners.forEach((l) => l());
  };

  return (
    <AnimatePresence>
      {open && (
        <m.div
          role="region"
          aria-label="Cookie consent"
          initial={{ opacity: 0, transform: "translateY(16px)" }}
          animate={{ opacity: 1, transform: "translateY(0px)" }}
          exit={{ opacity: 0, transform: "translateY(16px)" }}
          transition={{ duration: 0.24, ease: ease.out }}
          className="fixed inset-x-3 bottom-[calc(12px+env(safe-area-inset-bottom,0px))] z-[60] mx-auto max-w-[40rem] sm:inset-x-6"
        >
          <GlassPanel thickness="thick" className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:gap-6">
            <p className="text-[0.9375rem] leading-snug text-text-2">
              We use analytics cookies to see how the site is used. Nothing is set unless you allow it.{" "}
              <Link href="/cookies/" className="text-accent underline underline-offset-4">
                Cookie policy
              </Link>
            </p>
            <div className="flex shrink-0 gap-2">
              <Button variant="secondary" onClick={() => choose("denied")}>
                Decline
              </Button>
              <Button onClick={() => choose("granted")}>Allow</Button>
            </div>
          </GlassPanel>
        </m.div>
      )}
    </AnimatePresence>
  );
}
