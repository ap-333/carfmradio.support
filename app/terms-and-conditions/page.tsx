import Link from "next/link";
import { PageEnd, PageHero } from "@/components/PageShell";
import { LegalBody } from "@/components/Legal";
import { addressLine, site } from "@/lib/config";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata("/terms-and-conditions");

export default function Page() {
  return (
    <>
      <PageHero path="/terms-and-conditions" title="Terms & Conditions" intro={`Terms for using ${site.domain} and the independent sales assistance of ${site.legalEntity}.`} cta={false} />
      <LegalBody updated="December 11, 2026">
        <p>These Terms &amp; Conditions (&ldquo;Terms&rdquo;) govern your use of {site.domain} (the &ldquo;Site&rdquo;), operated by {site.legalEntity}, {site.legalEntityType} with its principal office at {addressLine}, doing business as {site.name} (&ldquo;we&rdquo;, &ldquo;us&rdquo;). By using the Site you agree to these Terms and to our <Link href="/privacy-policy">Privacy Policy</Link>. If you do not agree, please do not use the Site.</p>

        <h2>1. What we do, and what we do not do</h2>
        <p>We are an independent sales and assistance business. We provide information about automotive radio subscription options and help you connect with the applicable enrollment process. See our <Link href="/advertiser-disclosure">Advertiser Disclosure</Link> for who provides the subscription, who receives payment and how we are compensated.</p>
        <p>We are not the official website of any broadcaster, automotive manufacturer or subscription provider, and we are not affiliated with or endorsed by any of them unless expressly stated. We do not have access to your subscription account, billing or cancellation records, and we cannot change, cancel or refund a subscription unless we expressly tell you otherwise in writing.</p>

        <h2>2. Subscriptions are governed by the provider&apos;s terms</h2>
        <p>Any subscription is a separate arrangement governed by the terms of the provider identified to you before you pay. Those terms control price, billing, automatic renewal, cancellation, refunds, equipment, activation and service. We will state the provider, the price, the billing frequency and the renewal terms before you pay, and you may ask for them in writing. Please read them before you agree. Nothing on this Site is a contract offer or a guarantee of price, availability or eligibility.</p>

        <h2>3. Accuracy of information; compatibility</h2>
        <p>We try to keep information on the Site accurate and current, but packages, prices, promotions and requirements change and may differ from what is described here. Vehicle compatibility is not guaranteed; it depends on your vehicle and equipment and is confirmed during activation. Content on the Site is general information, not professional advice.</p>

        <h2>4. Use of the Site</h2>
        <p>You agree to use the Site lawfully and not to: (a) attempt to gain unauthorized access to the Site, its servers or other users&apos; data; (b) introduce malware or interfere with the Site&apos;s operation; (c) use automated means to scrape or overload the Site; (d) submit false, misleading or unlawful information; or (e) submit sensitive data, such as payment card numbers or passwords, through our forms.</p>

        <h2>5. Intellectual property</h2>
        <p>The Site&apos;s text, design, graphics and logos are owned by or licensed to {site.legalEntity} and are protected by law. You may view and print pages for personal, non-commercial use. Other uses require our written permission. Third-party names and marks, where mentioned, belong to their owners and do not imply affiliation or endorsement.</p>

        <h2>6. Communications</h2>
        <p>If you submit a form or call us, you agree we may contact you about your inquiry by phone or email. We will not send you marketing text messages or autodialed marketing calls unless you have given the consent required by law, we comply with the National Do Not Call Registry and applicable Texas telemarketing laws, and you can ask us to stop contacting you at any time.</p>

        <h2>7. Third-party links</h2>
        <p>The Site may link to third-party websites, such as official account-management pages. We do not control them, are not responsible for their content or practices, and a link is not an endorsement.</p>

        <h2>8. Disclaimers</h2>
        <p>The Site and its content are provided &ldquo;as is&rdquo; and &ldquo;as available&rdquo;. To the fullest extent permitted by law, we disclaim all warranties, express or implied, including merchantability, fitness for a particular purpose, accuracy and non-infringement. We do not warrant that the Site will be uninterrupted or error-free.</p>

        <h2>9. Limitation of liability</h2>
        <p>To the fullest extent permitted by law, {site.legalEntity} and its members, managers, employees and agents will not be liable for any indirect, incidental, special, consequential or punitive damages, or for lost profits or data, arising from your use of the Site or reliance on its content. Our total liability for any claim relating to the Site will not exceed one hundred U.S. dollars ($100). Some jurisdictions do not allow certain limitations, so some of these may not apply to you, and nothing in these Terms limits liability that cannot be limited by law or waives any right you have under the Texas Deceptive Trade Practices-Consumer Protection Act or other consumer-protection laws that cannot be waived. We are not responsible for the acts, omissions or terms of any subscription provider.</p>

        <h2>10. Indemnity</h2>
        <p>You agree to indemnify and hold harmless {site.legalEntity} from claims, losses and expenses (including reasonable attorneys&apos; fees) arising from your misuse of the Site or your violation of these Terms, to the extent permitted by law.</p>

        <h2>11. Governing law and disputes</h2>
        <p>These Terms and any dispute about the Site are governed by the laws of the State of Texas, where {site.legalEntity} is organized and has its principal office, without regard to its conflict-of-law rules. You agree that the state and federal courts located in {site.address.county}, {site.address.regionName} have exclusive jurisdiction over any dispute about these Terms or the Site, except that you may bring a claim in the courts of your state of residence where the law gives you a right to do so, and nothing here limits any right you have that cannot be waived. Please contact us first at <a href={site.phone.href}>{site.phone.display}</a> so we can try to resolve any concern informally. Texas consumers may also file a complaint with the Texas Attorney General&apos;s Consumer Protection Division.</p>

        <h2>12. General</h2>
        <p>If any part of these Terms is found unenforceable, the rest remains in effect. Our failure to enforce a provision is not a waiver. These Terms, together with the Privacy Policy and Advertiser Disclosure, are our entire agreement about the Site. We may change these Terms by posting a new version with a new effective date; continued use after that means you accept the changes.</p>

        <h2>13. Contact</h2>
        <p>{site.legalEntity}, doing business as {site.name}<br />{addressLine}<br />Phone: <a href={site.phone.href}>{site.phone.display}</a>, or use our <Link href="/contact-us">contact page</Link>.</p>
      </LegalBody>
      <PageEnd location="terms" cta={false} />
    </>
  );
}
