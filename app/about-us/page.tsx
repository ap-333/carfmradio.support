import Link from "next/link";
import { Eye, Gauge, Scale } from "lucide-react";
import FeatureCard from "@/components/FeatureCard";
import { PageEnd, PageHero, Section } from "@/components/PageShell";
import { site } from "@/lib/config";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata("/about-us");

export default function Page() {
  return (
    <>
      <PageHero path="/about-us" title="About Car FM Radio Support" intro="An independently operated automotive entertainment sales and assistance business." />
      <Section>
        <div className="max-w-3xl space-y-5 text-lg leading-relaxed text-muted">
          <p>{site.name} is an independently operated automotive entertainment sales and assistance business operated by {site.legalEntity}.</p>
          <p>Our objective is to help consumers understand automotive radio subscription options and connect with the appropriate sales and enrollment channels.</p>
          <p>We value transparent communication, accurate product information and informed purchasing decisions.</p>
          <p>{site.legalEntity} is {site.legalEntityType} based in {site.address.city}, {site.address.regionName}. Our business address is {site.address.line1}, {site.address.city}, {site.address.region} {site.address.postalCode}.</p>
          <p>To see who provides the subscription and how we are paid, read our <Link href="/advertiser-disclosure" className="font-semibold text-accent underline">Advertiser Disclosure</Link>.</p>
        </div>
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          <FeatureCard icon={Eye} title="Transparent communication">We tell you who we are, who provides the subscription and how the arrangement works.</FeatureCard>
          <FeatureCard icon={Gauge} title="Accurate product information">Prices, renewal terms and compatibility limits are stated plainly, including the unfavorable parts.</FeatureCard>
          <FeatureCard icon={Scale} title="Informed purchasing decisions">You get what you need to decide, and you can take your time.</FeatureCard>
        </div>
      </Section>
      <PageEnd location="about_us" />
    </>
  );
}
