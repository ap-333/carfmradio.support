import Link from "next/link";
import { ArrowUpCircle, ExternalLink, Layers, ReceiptText, RefreshCw, Info } from "lucide-react";
import FeatureCard from "@/components/FeatureCard";
import { PageEnd, PageHero, Section, SectionHead } from "@/components/PageShell";
import { commercial, site } from "@/lib/config";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata("/existing-customers");

export default function Page() {
  const { accountManagedBy, accountSupportUrl, accountSupportPhone } = commercial;
  return (
    <>
      <PageHero path="/existing-customers" title="Help for existing subscribers" intro="General information about packages, billing and renewals, and clear directions to the official place to manage your account." />
      <Section>
        <div className="rounded-3xl border border-amber/40 bg-amber/10 p-6 sm:p-8">
          <div className="flex gap-4">
            <Info className="mt-1 h-6 w-6 shrink-0 text-amber" aria-hidden />
            <div>
              <h2 className="text-xl font-extrabold">Independent sales help is not official account support</h2>
              <p className="mt-2 text-muted">
                {site.name} is an independent sales and assistance business. We <strong className="text-ink">cannot</strong> view or change your account, process cancellations, see your billing records or issue refunds. Those requests must go to the provider that manages your account.
              </p>
            </div>
          </div>
        </div>
      </Section>
      <Section tone="alt">
        <SectionHead title="What we can help with" />
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          <FeatureCard icon={Layers} title="Package inquiries">General information about what packages include and how they differ.</FeatureCard>
          <FeatureCard icon={ReceiptText} title="Billing information">General explanations of billing frequency and charges. We can&apos;t see your invoices.</FeatureCard>
          <FeatureCard icon={RefreshCw} title="Renewal inquiries">How renewals commonly work and what to ask your provider about your renewal price and date.</FeatureCard>
          <FeatureCard icon={ArrowUpCircle} title="Upgrade information">Options for moving to a different package, which is completed through the applicable enrollment process.</FeatureCard>
        </div>
      </Section>
      <Section>
        <SectionHead title="Manage your account with the official provider" intro="For cancellations, billing disputes, payment changes, refunds and account access, contact the provider that manages your account." />
        <div className="mt-8 max-w-2xl rounded-3xl border border-line bg-card p-7">
          <ExternalLink className="h-7 w-7 text-accent" aria-hidden />
          <dl className="mt-4 space-y-3">
            <div><dt className="font-bold">Who manages your account</dt><dd className="text-muted">{accountManagedBy ?? "Your provider is named on your subscription confirmation, receipt or billing statement. Check those documents first."}</dd></div>
            {accountSupportUrl && <div><dt className="font-bold">Official account website</dt><dd><a href={accountSupportUrl} rel="noopener noreferrer" className="break-all text-accent underline">{accountSupportUrl}</a></dd></div>}
            {accountSupportPhone && <div><dt className="font-bold">Official account support phone</dt><dd><a href={`tel:${accountSupportPhone.replace(/[^+\d]/g, "")}`} className="text-accent underline">{accountSupportPhone}</a></dd></div>}
          </dl>
          <p className="mt-5 text-sm text-muted">Not sure who your provider is? Call us and we&apos;ll help you work out where to start, or see our <Link href="/advertiser-disclosure" className="text-accent underline">disclosure page</Link>.</p>
        </div>
      </Section>
      <PageEnd location="existing_customers" />
    </>
  );
}
