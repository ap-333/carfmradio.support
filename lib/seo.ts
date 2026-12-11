import type { Metadata } from "next";
import { absUrl, lastReviewed, pageMeta, site } from "./config";

export function buildMetadata(path: string): Metadata {
  const m = pageMeta[path];
  const url = absUrl(path);
  return {
    title: { absolute: m.title },
    description: m.description,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      siteName: site.name,
      title: m.title,
      description: m.description,
      url,
      locale: "en_US",
      images: [{ url: `${site.url}/og-image.png`, width: 1200, height: 630, alt: `${site.name}: automotive radio subscription assistance` }],
    },
    twitter: { card: "summary_large_image", title: m.title, description: m.description, images: [`${site.url}/og-image.png`] },
    robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } },
  };
}

export const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": `${site.url}/#organization`,
  name: site.name,
  legalName: site.legalEntity,
  url: site.url,
  description: site.description,
  address: {
    "@type": "PostalAddress",
    streetAddress: site.address.line1,
    addressLocality: site.address.city,
    addressRegion: site.address.region,
    postalCode: site.address.postalCode,
    addressCountry: site.address.country,
  },
  areaServed: "US",
  contactPoint: [
    {
      "@type": "ContactPoint",
      telephone: site.phone.e164,
      contactType: "sales",
      areaServed: "US",
      availableLanguage: "English",
    },
  ],
};

const pageTypes: Record<string, string> = {
  "/about-us": "AboutPage",
  "/contact-us": "ContactPage",
  "/faq": "FAQPage",
};

const orgRef = { "@id": `${site.url}/#organization` };

export function webPageJsonLd(path: string) {
  const m = pageMeta[path];
  const url = absUrl(path);
  return {
    "@context": "https://schema.org",
    "@type": pageTypes[path] === "FAQPage" ? "WebPage" : (pageTypes[path] ?? "WebPage"),
    "@id": `${url}#webpage`,
    url,
    name: m.title,
    description: m.description,
    inLanguage: "en-US",
    dateModified: lastReviewed,
    isPartOf: { "@id": `${site.url}/#website` },
    publisher: orgRef,
  };
}

export const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${site.url}/#website`,
  url: site.url,
  name: site.name,
  description: site.description,
  inLanguage: "en-US",
  publisher: orgRef,
};

/** Service description: no prices or ratings are claimed. */
export const serviceJsonLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": `${site.url}/#service`,
  name: "Automotive radio subscription sales assistance",
  serviceType: "Independent sales assistance",
  description:
    "Independent sales representation and customer assistance for people exploring automotive radio subscription options.",
  provider: orgRef,
  areaServed: { "@type": "Country", name: "United States" },
  availableChannel: { "@type": "ServiceChannel", servicePhone: { "@type": "ContactPoint", telephone: site.phone.e164, contactType: "sales" } },
};
