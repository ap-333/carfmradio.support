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
 * (a tap on a tel: link). With config.analytics.fireConversionOnCallClick enabled the
 * tap is also reported as an Ads conversion. Qualified/completed calls are best measured
 * from call-provider data (e.g. call length) and imported separately.
 */
export function track(event: EventName, params: Record<string, string | number> = {}) {
  if (typeof window === "undefined" || typeof window.gtag !== "function") return;
  window.gtag("event", event, params);
}

/**
 * Reports the Google Ads conversion action (CFW-CFR-$6.66). Equivalent to the
 * gtag_report_conversion() snippet from Google Ads, except it never blocks navigation:
 * if tags are not loaded (no consent), it silently does nothing and any link still works.
 */
export function reportAdsConversion() {
  if (typeof window === "undefined" || typeof window.gtag !== "function") return;
  if (!analytics.adsId || !analytics.adsConversionLabel) return;
  window.gtag("event", "conversion", { send_to: `${analytics.adsId}/${analytics.adsConversionLabel}` });
}

/** Completed contact-form submission: a real lead. */
export const trackFormLeadConversion = reportAdsConversion;

/** Phone-link tap: reports the conversion only if fireConversionOnCallClick is enabled. */
export function trackCallTapConversion() {
  if (analytics.fireConversionOnCallClick) reportAdsConversion();
}
