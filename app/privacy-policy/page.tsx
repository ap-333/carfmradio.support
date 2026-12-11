import Link from "next/link";
import { PageEnd, PageHero } from "@/components/PageShell";
import { LegalBody, Verify } from "@/components/Legal";
import { analytics, commercial, site } from "@/lib/config";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata("/privacy-policy");

export default function Page() {
  const rec = commercial.callsRecorded;
  return (
    <>
      <PageHero path="/privacy-policy" title="Privacy Policy" intro={`How ${site.legalEntity} handles information collected through ${site.name}.`} cta={false} />
      <LegalBody updated="December 2026 (draft)">
        <Verify>This is a draft for review by the owner and qualified counsel. Confirm every statement matches actual practice before publishing.</Verify>
        <h2>Who we are</h2>
        <p>{site.name} (&ldquo;we&rdquo;, &ldquo;us&rdquo;) is operated by {site.legalEntity}. This policy covers {site.domain}. You can reach us at <a href={site.phone.href}>{site.phone.display}</a> or through our <Link href="/contact-us">contact page</Link>.</p>
        <h2>Information we collect</h2>
        <ul>
          <li><strong>Information you give us:</strong> your name, email address, inquiry category and message when you use our contact form, and anything you tell us by phone.</li>
          <li><strong>Technical information:</strong> basic data your browser sends automatically, such as IP address, device and browser type, and pages visited.</li>
          <li><strong>Analytics data</strong>, only if you accept analytics cookies (see below).</li>
        </ul>
        <p>Please do not send payment card numbers, passwords or government ID numbers through the contact form.</p>
        <h2>Contact form data</h2>
        <p>We use what you submit to respond to your inquiry and, where relevant, to help you with subscription information. Submissions are sent to our contact-handling systems and are not used for unrelated purposes.</p>
        <Verify>Name the actual tools that receive form submissions (email provider, CRM or helpdesk).</Verify>
        <h2>Telephone interactions</h2>
        {rec === true && <p>Calls to us may be recorded and monitored for quality, training and record-keeping. We tell you at the start of the call.</p>}
        {rec === false && <p>We do not record inbound calls. We may take notes about your inquiry so we can help you.</p>}
        {rec === undefined && <p>We may take notes about your call to help with your inquiry. If we record calls, we will tell you at the start of the call and, where the law requires, ask for your consent.</p>}
        <Verify>Set NEXT_PUBLIC_CALLS_RECORDED to true or false to reflect reality. Many US states require all-party consent to recording. Also confirm how any call-tracking provider handles call data.</Verify>
        <h2>Cookies and analytics</h2>
        {analytics.ga4Id || analytics.adsId ? (
          <p>With your consent, we use Google Analytics and Google Ads measurement tags to understand site traffic and the performance of our advertising. These tags are not loaded unless you choose &ldquo;Accept analytics&rdquo; on the banner. If you decline, they do not load. You can clear your choice by clearing this site&apos;s local storage in your browser. Tapping a phone number is recorded as an interest signal only; it is not treated as a completed purchase or call.</p>
        ) : (
          <p>This site is not currently configured to load analytics or advertising measurement tags. If that changes, they will load only after you consent.</p>
        )}
        <h2>Third-party services</h2>
        <p>We may share information with service providers who help us run the site and handle inquiries (such as hosting, email and customer-relationship tools), and with the subscription provider when you ask us to help you enroll. They may use it only to provide those services. See our <Link href="/advertiser-disclosure">Advertiser Disclosure</Link> for the relationships involved.</p>
        <p>We do not sell your personal information for money.</p>
        <Verify>Confirm whether any sharing could count as a &ldquo;sale&rdquo; or &ldquo;share&rdquo; under state laws (for example, advertising cookies or lead sharing), and update this section and your opt-out mechanism accordingly.</Verify>
        <h2>Data retention</h2>
        <p>We keep inquiry information only as long as needed to respond and keep reasonable business records, then delete or anonymize it.</p>
        <Verify>State the actual retention period (for example, 24 months) and legal record-keeping obligations.</Verify>
        <h2>Data security</h2>
        <p>We use reasonable measures to protect information, including encrypted connections (HTTPS) and limits on who can access submissions. No method of transmission or storage is completely secure.</p>
        <h2>Your privacy rights</h2>
        <p>Depending on where you live, you may have the right to know what personal information we hold about you, to request access, correction or deletion, and to opt out of certain sharing or targeted advertising. To make a request, call us or use the <Link href="/contact-us">contact form</Link>. We will not discriminate against you for exercising your rights, and we may need to verify your identity first.</p>
        <Verify>Add state-specific disclosures (e.g., California) and a response process if your volume or data practices trigger those laws.</Verify>
        <h2>Children</h2>
        <p>Our services are intended for adults. We do not knowingly collect information from children under 13.</p>
        <h2>Changes</h2>
        <p>We may update this policy and will post the new version here with a new date.</p>
        <h2>Contact</h2>
        <p>{site.legalEntity}, {site.name}. Phone: <a href={site.phone.href}>{site.phone.display}</a>.</p>
        <Verify>Add a mailing or email contact for privacy requests if the business has one. We have not invented an address.</Verify>
      </LegalBody>
      <PageEnd location="privacy" cta={false} />
    </>
  );
}
