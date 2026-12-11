import Link from "next/link";
import { PageEnd, PageHero } from "@/components/PageShell";
import { LegalBody, Verify } from "@/components/Legal";
import { site } from "@/lib/config";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata("/terms-and-conditions");

export default function Page() {
  return (
    <>
      <PageHero path="/terms-and-conditions" title="Terms & Conditions" intro={`Terms for using ${site.domain} and our independent sales assistance services.`} cta={false} />
      <LegalBody updated="December 2026 (draft)">
        <Verify>This is a draft for review by the owner and qualified counsel before publication.</Verify>
        <h2>About these terms</h2>
        <p>This website is operated by {site.legalEntity} as {site.name}. By using it, you agree to these terms. If you do not agree, please do not use the site.</p>
        <h2>What we do, and what we don&apos;t</h2>
        <p>We are an independent sales and assistance business. We provide information about automotive radio subscription options and help you connect with the applicable enrollment process. See our <Link href="/advertiser-disclosure">Advertiser Disclosure</Link> for who provides the subscription and how we are compensated.</p>
        <p>We are not the official website of any broadcaster, automotive manufacturer or subscription provider. We cannot access or change your subscription account, billing or cancellation records unless we expressly tell you otherwise.</p>
        <h2>Subscription terms come from the provider</h2>
        <p>The subscription itself is provided under the terms of the provider named to you before purchase. Those terms govern price, billing, renewal, cancellation, refunds and service. We will tell you the provider, price, billing frequency and renewal terms before you pay. Read them before you agree.</p>
        <h2>Information accuracy and compatibility</h2>
        <p>We try to keep information accurate, but packages, prices and promotions change and may differ from what is shown. Vehicle compatibility is not guaranteed and is confirmed during activation.</p>
        <h2>Using the website</h2>
        <ul>
          <li>Use the site lawfully and do not attempt to disrupt it or access it without authorization.</li>
          <li>Provide accurate information in forms and do not submit sensitive data such as card numbers or passwords through them.</li>
          <li>Content on this site is owned by or licensed to us. You may not copy it for commercial use without permission.</li>
        </ul>
        <h2>Communications</h2>
        <p>If you submit a form or call us, you agree we may contact you about your inquiry. Marketing communications, if any, will be sent only where permitted by law and will include a way to opt out.</p>
        <Verify>Confirm whether any text or marketing outreach occurs and add the consent language the law requires (e.g., TCPA).</Verify>
        <h2>Disclaimers</h2>
        <p>The site is provided &ldquo;as is.&rdquo; To the fullest extent permitted by law, we disclaim warranties and are not liable for indirect or consequential damages arising from use of the site. Some jurisdictions do not allow certain limitations, so some of these may not apply to you.</p>
        <h2>Third-party links</h2>
        <p>We may link to third-party sites, such as official account-management pages. We do not control them and are not responsible for their content.</p>
        <h2>Governing law</h2>
        <p>These terms are governed by the laws of the State of [state to be confirmed by owner], without regard to conflict-of-law rules.</p>
        <Verify>Insert the governing state and any dispute-resolution venue. Replace the bracketed text above.</Verify>
        <h2>Changes and contact</h2>
        <p>We may update these terms and will post changes here. Questions: <a href={site.phone.href}>{site.phone.display}</a> or our <Link href="/contact-us">contact page</Link>.</p>
      </LegalBody>
      <PageEnd location="terms" cta={false} />
    </>
  );
}
