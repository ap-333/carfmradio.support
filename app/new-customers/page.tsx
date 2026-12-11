import Link from "next/link";
import { BadgeDollarSign, Car, ClipboardCheck, Gift, PackageSearch, PhoneCall } from "lucide-react";
import FeatureCard from "@/components/FeatureCard";
import { CommercialDisclosure } from "@/components/DisclosureNotice";
import { PageEnd, PageHero, Section, SectionHead } from "@/components/PageShell";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata("/new-customers");

export default function Page() {
  return (
    <>
      <PageHero path="/new-customers" title="Start a new subscription with clear answers first" intro="Talk to an independent sales representative about packages, pricing, vehicle compatibility and how enrollment works, before you commit to anything." />
      <Section>
        <SectionHead title="What we can help with" />
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <FeatureCard icon={PackageSearch} title="New subscription information">How subscription radio works, what a package includes and what you should expect to pay.</FeatureCard>
          <FeatureCard icon={Gift} title="Available packages">A walk-through of the current packages, including any promotions you may be eligible for and their conditions.</FeatureCard>
          <FeatureCard icon={Car} title="Vehicle compatibility">Share your vehicle details and we&apos;ll help you understand whether a compatible receiver is likely, or if equipment is needed.</FeatureCard>
          <FeatureCard icon={BadgeDollarSign} title="Pricing inquiries">Regular, promotional and renewal prices, billing frequency and any additional charges, stated before you pay.</FeatureCard>
          <FeatureCard icon={ClipboardCheck} title="Enrollment guidance">What happens next, who processes your enrollment and payment, and what you&apos;ll receive in writing.</FeatureCard>
          <FeatureCard icon={PhoneCall} title="Talk to a person">Call and ask anything. You are never obliged to enroll after speaking with us.</FeatureCard>
        </div>
      </Section>
      <Section tone="alt">
        <CommercialDisclosure />
        <p className="mt-6 text-muted">Prefer to compare first? See <Link href="/subscription-options" className="font-semibold text-accent underline">subscription options</Link>, or <Link href="/automotive-radio" className="font-semibold text-accent underline">learn how automotive radio works</Link>.</p>
      </Section>
      <PageEnd location="new_customers" />
    </>
  );
}
