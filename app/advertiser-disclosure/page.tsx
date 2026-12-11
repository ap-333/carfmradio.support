import Link from "next/link";
import { CommercialDisclosure } from "@/components/DisclosureNotice";
import { LegalBody, Verify } from "@/components/Legal";
import { PageEnd, PageHero, Section } from "@/components/PageShell";
import { commercial, site } from "@/lib/config";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata("/advertiser-disclosure");

export default function Page() {
  const c = commercial.receivesCommission;
  return (
    <>
      <PageHero path="/advertiser-disclosure" title="Advertiser & commercial relationship disclosure" intro="Who runs this site, how it makes money and who provides the subscription you would be buying." cta={false} />
      <Section>
        <CommercialDisclosure />
        <div className="mt-6"><Verify>Every row above comes from environment variables (see .env.example). Fill each one with the real arrangement and keep it accurate. Do not publish with unset rows or claim authorization you cannot document.</Verify></div>
      </Section>
      <LegalBody updated="December 2026 (draft)">
        <h2>Who owns and operates this website</h2>
        <p>{site.name} ({site.domain}) is owned and operated by {site.legalEntity}.</p>
        <h2>What services we offer</h2>
        <p>We provide information about automotive radio subscription options and sales assistance by telephone. We help you understand packages, pricing and enrollment steps.</p>
        <h2>Do we receive commissions?</h2>
        <p>{c === true ? "Yes. We may receive a commission or fee from the provider or a partner when you subscribe through us. This does not change your price unless we tell you so." : c === false ? "No. We do not receive a commission or referral fee for subscriptions sold through this site." : "Whether and how we are paid is stated to you on the phone before you pay, and you can ask for it in writing."}</p>
        <h2>Are we a sales intermediary?</h2>
        <p>Yes. We act as an independent sales intermediary. The subscription contract is with the provider identified to you before you pay, not with {site.name}, unless we expressly say otherwise.</p>
        <h2>Who provides the underlying subscription?</h2>
        <p>{commercial.providerName ? <>The subscription is provided by {commercial.providerUrl ? <a href={commercial.providerUrl} rel="noopener noreferrer">{commercial.providerName}</a> : commercial.providerName}.</> : "We identify the subscription provider to you by name on the phone and in writing before you pay."}{" "}We are not affiliated with or endorsed by the provider unless stated in the table above.</p>
        <h2>Independent business disclosure</h2>
        <p>{site.name} is an independently operated sales and assistance business operated by {site.legalEntity}. This website is not the official website of any radio broadcaster, automotive manufacturer or subscription service provider. We are not affiliated with or endorsed by any third-party company unless expressly stated. We do not claim to be an authorized dealer, official representative or exclusive partner of any company.</p>
        <h2>How to contact us</h2>
        <p>Call <a href={site.phone.href}>{site.phone.display}</a> or use our <Link href="/contact-us">contact page</Link>.</p>
      </LegalBody>
      <PageEnd location="advertiser_disclosure" cta={false} />
    </>
  );
}
