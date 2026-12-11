"use client";

import Script from "next/script";
import { useEffect, useState } from "react";
import { analytics } from "@/lib/config";

const KEY = "cfm_analytics_consent";
type Choice = "granted" | "denied" | null;

/**
 * Privacy-conscious analytics: nothing loads until the visitor accepts.
 * Google tags are only injected after "Accept analytics".
 */
export default function Analytics() {
  const configured = Boolean(analytics.gtmId || analytics.ga4Id || analytics.adsId);
  const [choice, setChoice] = useState<Choice>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    // Honor Global Privacy Control: treat it as a standing "decline" and never load tags.
    if ((navigator as Navigator & { globalPrivacyControl?: boolean }).globalPrivacyControl === true) {
      setChoice("denied");
      setReady(true);
      return;
    }
    try {
      const v = localStorage.getItem(KEY);
      if (v === "granted" || v === "denied") setChoice(v);
    } catch {}
    setReady(true);
  }, []);

  function decide(c: "granted" | "denied") {
    try { localStorage.setItem(KEY, c); } catch {}
    setChoice(c);
  }

  if (!configured) return null;
  const primary = (analytics.ga4Id ?? analytics.adsId)!;

  return (
    <>
      {choice === "granted" && analytics.gtmId && (
        <>
          <Script id="gtm-init" strategy="afterInteractive">{`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            window.gtag = gtag;
            gtag('js', new Date());
            window.dataLayer.push({'gtm.start': new Date().getTime(), event: 'gtm.js'});
            window.gtag_report_conversion = function (url) {
              var callback = function () { if (typeof url !== 'undefined') { window.location = url; } };
              gtag('event', 'conversion', { 'send_to': '${analytics.adsId}/${analytics.adsConversionLabel}', 'event_callback': callback });
              return false;
            };
          `}</Script>
          <Script src={`https://www.googletagmanager.com/gtm.js?id=${analytics.gtmId}`} strategy="afterInteractive" />
        </>
      )}
      {choice === "granted" && !analytics.gtmId && (
        <>
          <Script src={`https://www.googletagmanager.com/gtag/js?id=${primary}`} strategy="afterInteractive" />
          <Script id="gtag-init" strategy="afterInteractive">{`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            window.gtag = gtag;
            gtag('js', new Date());
            ${analytics.ga4Id ? `gtag('config', '${analytics.ga4Id}', { anonymize_ip: true });` : ""}
            ${analytics.adsId ? `gtag('config', '${analytics.adsId}');` : ""}
          `}</Script>
        </>
      )}
      {ready && choice === null && (
        <div role="dialog" aria-label="Analytics cookies" className="fixed inset-x-3 bottom-24 z-[60] mx-auto max-w-xl rounded-2xl border border-line bg-card p-5 shadow-2xl lg:bottom-6 lg:left-6 lg:right-auto">
          <p className="text-sm leading-relaxed text-muted">
            We use analytics and advertising measurement cookies to understand how the site performs. They load only if you accept. See our{" "}
            <a href="/privacy-policy/" className="font-semibold text-accent underline">Privacy Policy</a>.
          </p>
          <div className="mt-4 flex gap-3">
            <button onClick={() => decide("denied")} className="min-h-11 flex-1 rounded-full border border-line px-4 font-bold">Decline</button>
            <button onClick={() => decide("granted")} className="min-h-11 flex-1 rounded-full bg-accent px-4 font-bold text-white">Accept analytics</button>
          </div>
        </div>
      )}
    </>
  );
}
