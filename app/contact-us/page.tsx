import Link from "next/link";
import { Building2, Phone } from "lucide-react";
import ContactForm from "@/components/ContactForm";
import CallButton from "@/components/CallButton";
import { PageEnd, PageHero, Section } from "@/components/PageShell";
import { site } from "@/lib/config";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata("/contact-us");

export default function Page() {
  return (
    <>
      <PageHero path="/contact-us" title="Contact us" intro="The fastest way to reach us is by phone. You can also send an inquiry or write to us at our business address." cta={false} />
      <Section>
        <div className="grid gap-10 lg:grid-cols-[1fr_1.2fr]">
          <div className="space-y-6">
            <div className="rounded-3xl border border-line bg-card p-7">
              <Phone className="h-7 w-7 text-amber" aria-hidden />
              <h2 className="mt-3 text-xl font-extrabold">Call us</h2>
              <a href={site.phone.href} className="mt-1 block text-3xl font-extrabold tracking-tight hover:text-amber">{site.phone.display}</a>
              {site.businessHours && <p className="mt-2 text-muted">Hours: {site.businessHours}</p>}
              <CallButton location="contact_page" size="lg" className="mt-5 w-full" />
            </div>
            <div className="rounded-3xl border border-line bg-card p-7">
              <Building2 className="h-7 w-7 text-accent" aria-hidden />
              <h2 className="mt-3 text-xl font-extrabold">Business details</h2>
              <dl className="mt-3 space-y-2">
                <div><dt className="text-sm text-muted">Business name</dt><dd className="font-bold">{site.name}</dd></div>
                <div><dt className="text-sm text-muted">Legal entity</dt><dd className="font-bold">{site.legalEntity}</dd></div>
                <div><dt className="text-sm text-muted">Business address</dt><dd className="font-bold"><address className="not-italic">{site.address.line1}<br />{site.address.city}, {site.address.region} {site.address.postalCode}</address></dd></div>
                <div><dt className="text-sm text-muted">Phone</dt><dd className="font-bold">{site.phone.display}</dd></div>
              </dl>
            </div>
            <p className="text-sm text-muted">Need to change or cancel an existing subscription? We can&apos;t access accounts. See <Link href="/existing-customers" className="text-accent underline">Existing Customers</Link>.</p>
          </div>
          <div>
            <h2 className="mb-5 text-2xl font-extrabold tracking-tight">Send an inquiry</h2>
            <ContactForm />
          </div>
        </div>
      </Section>
      <PageEnd location="contact_us" cta={false} />
    </>
  );
}
