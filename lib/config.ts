/**
 * Central business configuration. Every business fact on the site comes from here.
 * Values that depend on the real commercial arrangement are read from environment
 * variables so the owner can set them without touching components.
 */

const env = (v: string | undefined) => (v && v.trim() !== "" ? v.trim() : undefined);
const bool = (v: string | undefined): boolean | undefined => {
  const s = env(v)?.toLowerCase();
  return s === "true" ? true : s === "false" ? false : undefined;
};

export type RelationshipType = "authorized-representative" | "independent-reseller" | "affiliate";

export const site = {
  name: "Car FM Radio Support",
  shortName: "CAR FM RADIO SUPPORT",
  domain: "carfmradio.support",
  url: env(process.env.NEXT_PUBLIC_SITE_URL) ?? "https://carfmradio.support",
  legalEntity: "VELADIGITAL SERVICES LLC",
  legalEntityType: "a Texas limited liability company",
  copyrightYear: 2026,
  phone: {
    display: "(888) 710-5975",
    e164: "+18887105975",
    href: "tel:+18887105975",
  },
  // Only shown when set. Never invent hours.
  businessHours: env(process.env.NEXT_PUBLIC_BUSINESS_HOURS),
  address: {
    line1: "103 W Mayberry St",
    city: "Laredo",
    region: "TX",
    regionName: "Texas",
    postalCode: "78041-3167",
    country: "US",
    county: "Webb County",
  },
  tagline: "Automotive radio subscription assistance",
  description:
    "Explore automotive radio subscription options, discover available entertainment packages and speak with an independent sales representative.",
} as const;

/** Absolute URL for a site path, always with a trailing slash to match the hosted URLs. */
export const absUrl = (path: string) => `${site.url}${path === "/" ? "/" : path.replace(/\/$/, "") + "/"}`;

/** One-line mailing address, derived from site.address. */
export const addressLine = `${site.address.line1}, ${site.address.city}, ${site.address.region} ${site.address.postalCode}`;

export const analytics = {
  /** Google Tag Manager container. When set, GTM is the only Google tag loaded (after consent). */
  gtmId: env(process.env.NEXT_PUBLIC_GTM_ID) ?? "GTM-PXFDQCBD",
  ga4Id: env(process.env.NEXT_PUBLIC_GA4_ID),
  adsId: env(process.env.NEXT_PUBLIC_GOOGLE_ADS_ID) ?? "AW-18627423175",
  /** Google Ads conversion action "CFW-CFR-$6.66". */
  adsConversionLabel: env(process.env.NEXT_PUBLIC_GOOGLE_ADS_FORM_LABEL) ?? "gH8hCIuJkModEMfXn7JF",
  /**
   * Whether a tap on a phone link also reports the Ads conversion above (enabled by the owner).
   * Note a tap measures intent, not a connected call; contact-form submissions always report it too.
   */
  fireConversionOnCallClick: true,
} as const;

export const relationshipLabels: Record<RelationshipType, string> = {
  "authorized-representative": "Authorized representative (under a written agreement)",
  "independent-reseller": "Independent reseller",
  affiliate: "Independent affiliate / referral sales partner",
};

const relType = env(process.env.NEXT_PUBLIC_RELATIONSHIP_TYPE) as RelationshipType | undefined;

/**
 * Commercial-relationship disclosure. Each field renders on the site. If a field is
 * not yet configured, the site says so plainly and tells customers they will be told
 * the answer in writing before they pay. The owner MUST complete these before launch.
 */
export const commercial = {
  providerName: env(process.env.NEXT_PUBLIC_PROVIDER_NAME),
  providerUrl: env(process.env.NEXT_PUBLIC_PROVIDER_URL),
  relationshipType: relType && relType in relationshipLabels ? relType : undefined,
  isAuthorizedRepresentative: bool(process.env.NEXT_PUBLIC_AUTHORIZED_REPRESENTATIVE) ?? false,
  paymentRecipient: env(process.env.NEXT_PUBLIC_PAYMENT_RECIPIENT),
  fulfilledBy: env(process.env.NEXT_PUBLIC_FULFILLED_BY),
  accountManagedBy: env(process.env.NEXT_PUBLIC_ACCOUNT_MANAGED_BY),
  accountSupportUrl: env(process.env.NEXT_PUBLIC_ACCOUNT_SUPPORT_URL),
  accountSupportPhone: env(process.env.NEXT_PUBLIC_ACCOUNT_SUPPORT_PHONE),
  receivesCommission: bool(process.env.NEXT_PUBLIC_RECEIVES_COMMISSION),
  callsRecorded: bool(process.env.NEXT_PUBLIC_CALLS_RECORDED),
} as const;

export type Package = {
  id: string;
  name: string;
  description: string;
  features: string[];
  duration: string;
  regularPrice: string;
  promotionalPrice?: string;
  renewalPrice: string;
  billingFrequency: string;
  additionalCharges: string;
  eligibility: string;
  renewalConditions: string;
};

/**
 * Subscription packages. Intentionally empty: do not invent packages, prices or promotions.
 * Add real entries from the provider's current published terms; the Subscription Options
 * page and cards render automatically. Example shape:
 *
 * { id: "example", name: "...", description: "...", features: ["..."], duration: "...",
 *   regularPrice: "$0.00", promotionalPrice: "$0.00", renewalPrice: "$0.00",
 *   billingFrequency: "...", additionalCharges: "...", eligibility: "...",
 *   renewalConditions: "..." }
 */
export const packages: Package[] = [];

export const nav = [
  { label: "Home", href: "/" },
  { label: "Automotive Radio", href: "/automotive-radio" },
  { label: "Subscription Options", href: "/subscription-options" },
  { label: "New Customers", href: "/new-customers" },
  { label: "Existing Customers", href: "/existing-customers" },
  { label: "About Us", href: "/about-us" },
  { label: "Contact Us", href: "/contact-us" },
] as const;

export const footerCols = {
  explore: [
    { label: "Home", href: "/" },
    { label: "Automotive Radio", href: "/automotive-radio" },
    { label: "Subscription Options", href: "/subscription-options" },
    { label: "New Customers", href: "/new-customers" },
  ],
  support: [
    { label: "Existing Customers", href: "/existing-customers" },
    { label: "FAQ", href: "/faq" },
    { label: "About Us", href: "/about-us" },
    { label: "Contact Us", href: "/contact-us" },
  ],
  legal: [
    { label: "Privacy Policy", href: "/privacy-policy" },
    { label: "Terms & Conditions", href: "/terms-and-conditions" },
    { label: "Advertiser Disclosure", href: "/advertiser-disclosure" },
  ],
} as const;

export const footerDisclosure =
  "Car FM Radio Support is an independently operated sales and assistance business operated by VELADIGITAL SERVICES LLC. This website is not the official website of any radio broadcaster, automotive manufacturer or subscription service provider. We are not affiliated with or endorsed by any third-party company unless expressly stated.";

export const pageMeta: Record<string, { title: string; description: string }> = {
  "/": {
    title: "Car FM Radio Support | Automotive Radio Subscription Assistance",
    description: site.description,
  },
  "/automotive-radio": {
    title: "Automotive Radio Subscriptions | Car FM Radio Support",
    description:
      "Learn how subscription-based automotive radio works, what equipment and activation steps may be involved, and why compatibility depends on your vehicle.",
  },
  "/subscription-options": {
    title: "Subscription Options & Pricing | Car FM Radio Support",
    description:
      "Compare packages by price, renewal terms, billing frequency and eligibility. Know the provider before you commit.",
  },
  "/new-customers": {
    title: "New Subscription Assistance | Car FM Radio Support",
    description:
      "Starting a new automotive radio subscription? Talk to an independent sales representative about packages, pricing, vehicle compatibility and enrollment.",
  },
  "/existing-customers": {
    title: "Existing Subscriber Help | Car FM Radio Support",
    description:
      "General subscription information, package and renewal questions, and directions to official provider account management for existing subscribers.",
  },
  "/faq": {
    title: "Frequently Asked Questions | Car FM Radio Support",
    description:
      "Answers about automotive subscription radio, compatibility, equipment, pricing, renewals, and who operates Car FM Radio Support.",
  },
  "/about-us": {
    title: "About Car FM Radio Support | Independent Sales & Assistance",
    description:
      "Car FM Radio Support is an independently operated automotive entertainment sales and assistance business operated by VELADIGITAL SERVICES LLC.",
  },
  "/contact-us": {
    title: "Contact Us | Car FM Radio Support",
    description:
      "Call (888) 710-5975 or send an inquiry to Car FM Radio Support, operated by VELADIGITAL SERVICES LLC.",
  },
  "/privacy-policy": {
    title: "Privacy Policy | Car FM Radio Support",
    description:
      "How VELADIGITAL SERVICES LLC collects, uses and protects information submitted through Car FM Radio Support, including forms, calls and analytics.",
  },
  "/terms-and-conditions": {
    title: "Terms & Conditions | Car FM Radio Support",
    description:
      "Terms governing use of the Car FM Radio Support website and the independent sales assistance services of VELADIGITAL SERVICES LLC.",
  },
  "/advertiser-disclosure": {
    title: "Advertiser Disclosure | Car FM Radio Support",
    description:
      "Who owns this website, how it earns money, who provides the underlying subscription and how our commercial relationship works.",
  },
};

/** Date content was last substantively reviewed. Update when page content changes. */
export const lastReviewed = "2026-12-11";

export const related: Record<string, { label: string; href: string; blurb: string }[]> = {
  home: [],
  automotive_radio: [
    { label: "Subscription Options", href: "/subscription-options", blurb: "Compare packages, renewal terms and billing." },
    { label: "New Customers", href: "/new-customers", blurb: "Start a subscription with clear answers first." },
    { label: "FAQ", href: "/faq", blurb: "Compatibility, equipment and activation questions." },
  ],
  subscription_options: [
    { label: "Automotive Radio", href: "/automotive-radio", blurb: "How subscription radio and compatibility work." },
    { label: "New Customers", href: "/new-customers", blurb: "Pricing questions and enrollment guidance." },
    { label: "Advertiser Disclosure", href: "/advertiser-disclosure", blurb: "Who provides the subscription." },
  ],
  new_customers: [
    { label: "Subscription Options", href: "/subscription-options", blurb: "See what every package quote includes." },
    { label: "Automotive Radio", href: "/automotive-radio", blurb: "Check equipment and compatibility basics." },
    { label: "Contact Us", href: "/contact-us", blurb: "Call or send an inquiry." },
  ],
  existing_customers: [
    { label: "FAQ", href: "/faq", blurb: "Renewals, billing and account access answered." },
    { label: "Subscription Options", href: "/subscription-options", blurb: "Explore package and upgrade information." },
    { label: "Advertiser Disclosure", href: "/advertiser-disclosure", blurb: "Who manages accounts and payments." },
  ],
  faq: [
    { label: "Subscription Options", href: "/subscription-options", blurb: "Compare packages and pricing terms." },
    { label: "Existing Customers", href: "/existing-customers", blurb: "Where to manage an existing account." },
    { label: "About Us", href: "/about-us", blurb: "Who operates this website." },
  ],
  about_us: [
    { label: "Advertiser Disclosure", href: "/advertiser-disclosure", blurb: "How we are paid and who provides the subscription." },
    { label: "Automotive Radio", href: "/automotive-radio", blurb: "Learn how subscription radio works." },
    { label: "Contact Us", href: "/contact-us", blurb: "Talk to our independent sales team." },
  ],
  contact_us: [],
  privacy: [],
  terms: [],
  advertiser_disclosure: [
    { label: "About Us", href: "/about-us", blurb: "Who we are." },
    { label: "Subscription Options", href: "/subscription-options", blurb: "Packages and recurring billing terms." },
    { label: "Privacy Policy", href: "/privacy-policy", blurb: "How we handle your information." },
  ],
};

export const crumbLabels: Record<string, string> = Object.fromEntries(
  [...nav, ...footerCols.support, ...footerCols.legal].map((l) => [l.href, l.label]),
);
