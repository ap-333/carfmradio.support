import Link from "next/link";
import { packages } from "@/lib/config";
import { CommercialDisclosure } from "@/components/DisclosureNotice";
import { PageEnd, PageHero, Section, SectionHead } from "@/components/PageShell";
import SubscriptionCard from "@/components/SubscriptionCard";
import ViewTracker from "@/components/ViewTracker";
import CallButton from "@/components/CallButton";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata("/subscription-options");

const everyQuote = [
  ["Package name and description", "What the package is called and what it includes."],
  ["Channel features", "The lineup and features you get."],
  ["Subscription duration", "How long the term runs."],
  ["Regular price", "The standard price."],
  ["Promotional price", "Any introductory price, if you qualify."],
  ["Renewal price", "What you pay when the term renews."],
  ["Billing frequency", "How often you are charged."],
  ["Additional charges", "Fees, taxes, equipment or activation costs."],
  ["Eligibility", "Who can get the package or promotion."],
  ["Renewal and cancellation conditions", "How and when it renews, and how to cancel."],
];

export default function Page() {
  return (
    <>
      <ViewTracker event="subscription_options_view" />
      <PageHero path="/subscription-options" title="Subscription options" intro="Compare packages by price, renewal terms, billing frequency and eligibility. Recurring billing and renewal conditions are shown with every package." />

      <Section>
        {packages.length > 0 ? (
          <>
            <SectionHead title="Available packages" />
            <div className="mt-10 grid gap-6 lg:grid-cols-2 xl:grid-cols-3">
              {packages.map((p) => <SubscriptionCard key={p.id} pkg={p} />)}
            </div>
          </>
        ) : (
          <div className="rounded-3xl border border-line bg-card p-7 sm:p-10">
            <h2 className="text-2xl font-extrabold tracking-tight sm:text-3xl">Current packages and pricing are confirmed by phone</h2>
            <p className="mt-3 max-w-2xl text-lg text-muted">
              Packages and prices change, so we don&apos;t publish a fixed price list that could be out of date. Call and we&apos;ll give you the current figures, and you can ask for them in writing before you pay.
            </p>
            <CallButton location="subscription_options_empty" className="mt-6" />
          </div>
        )}
      </Section>

      <Section tone="alt">
        <SectionHead title="What every package quote tells you" intro="Before you enroll, you should be able to see all of these for the package you're considering." />
        <div className="mt-10 overflow-hidden rounded-3xl border border-line bg-card">
          <dl className="divide-y divide-line">
            {everyQuote.map(([k, v]) => (
              <div key={k} className="grid gap-1 px-6 py-4 sm:grid-cols-[18rem_1fr] sm:gap-6">
                <dt className="font-bold">{k}</dt>
                <dd className="text-muted">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </Section>

      <Section>
        <SectionHead title="Recurring billing, renewal and cancellation" />
        <ul className="prose-legal mt-4 max-w-3xl">
          <li>Subscriptions usually bill on a recurring schedule and may renew automatically at the renewal price, which can be higher than a promotional price.</li>
          <li>Cancellation and refund conditions are set by the provider of your subscription. We tell you what they are before you pay.</li>
          <li>Equipment, activation or other fees may be charged in addition to the subscription.</li>
          <li>Promotions have eligibility rules and end dates.</li>
        </ul>
        <div className="mt-10"><CommercialDisclosure /></div>
        <p className="mt-6 text-muted">Questions about a package? <Link href="/faq" className="font-semibold text-accent underline">Read the FAQ</Link> or <Link href="/contact-us" className="font-semibold text-accent underline">contact us</Link>.</p>
      </Section>
      <PageEnd location="subscription_options" />
    </>
  );
}
