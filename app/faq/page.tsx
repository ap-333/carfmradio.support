import FAQAccordion from "@/components/FAQAccordion";
import { PageEnd, PageHero, Section } from "@/components/PageShell";
import { faqs } from "@/lib/content";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata("/faq");

export default function Page() {
  const ld = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: typeof f.a === "string" ? f.a : undefined },
    })).filter((q) => q.acceptedAnswer.text),
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <PageHero path="/faq" title="Frequently asked questions" intro="Plain answers about automotive subscription radio, pricing, renewals and who we are." />
      <Section><div className="mx-auto max-w-3xl"><FAQAccordion items={faqs} /></div></Section>
      <PageEnd location="faq" />
    </>
  );
}
