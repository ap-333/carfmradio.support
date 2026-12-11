import { analytics } from "./config";

export type EventName =
  | "phone_call_click"
  | "hero_call_click"
  | "mobile_call_click"
  | "contact_form_submit"
  | "subscription_options_view";

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

/**
 * Sends a GA4 event. Safe no-op when analytics are not configured or the visitor
 * has not accepted analytics cookies (the gtag script is not loaded in that case).
 *
 * NOTE: phone_call_click / hero_call_click / mobile_call_click record INTENT only
 * (a tap on a tel: link). They are never sent to Google Ads as conversions.
 * Qualified/completed calls must be measured from call-provider data (e.g. call
 * length from the carrier or a call-tracking platform) and imported separately.
 */
export function track(event: EventName, params: Record<string, string | number> = {}) {
  if (typeof window === "undefined" || typeof window.gtag !== "function") return;
  window.gtag("event", event, params);
}

/**
 * Google Ads conversion for a COMPLETED contact-form submission only.
 * Requires NEXT_PUBLIC_GOOGLE_ADS_ID and NEXT_PUBLIC_GOOGLE_ADS_FORM_LABEL.
 */
export function trackFormLeadConversion() {
  if (typeof window === "undefined" || typeof window.gtag !== "function") return;
  if (!analytics.adsId || !analytics.adsFormLabel) return;
  window.gtag("event", "conversion", { send_to: `${analytics.adsId}/${analytics.adsFormLabel}` });
}
