declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

/** localStorage key holding the visitor's cookie choice ("granted" | "denied"). */
export const CONSENT_KEY = "cookie-consent";
export type Consent = "granted" | "denied";

/**
 * GA4 init, run inline before gtag.js loads. Google Consent Mode v2:
 * everything defaults to "denied", then a stored "granted" choice (from an
 * earlier visit) is restored before the first `config` call, so no cookie is
 * ever set without consent.
 */
export function gaInitScript(measurementId: string) {
  return `window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('consent', 'default', {ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'denied'});
try { if (localStorage.getItem('${CONSENT_KEY}') === 'granted') gtag('consent', 'update', {analytics_storage:'granted'}); } catch (e) {}
gtag('js', new Date());
gtag('config', '${measurementId}');`;
}

/** Store the visitor's choice and tell GA. Ad storage is never granted: the site runs no ads. */
export function setAnalyticsConsent(value: Consent) {
  try {
    localStorage.setItem(CONSENT_KEY, value);
  } catch {
    // Storage blocked: the choice applies to this page view only.
  }
  window.gtag?.("consent", "update", { analytics_storage: value });
}

/** No-ops until NEXT_PUBLIC_GA_MEASUREMENT_ID is set and the GA4 script has loaded. */
export function trackEvent(name: string, params?: Record<string, string>) {
  if (typeof window === "undefined" || typeof window.gtag !== "function") return;
  window.gtag("event", name, params);
}
