import Link from "next/link";
import { PageEnd, PageHero } from "@/components/PageShell";
import { LegalBody } from "@/components/Legal";
import { analytics, commercial, site } from "@/lib/config";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata("/privacy-policy");

export default function Page() {
  const rec = commercial.callsRecorded;
  const hasAnalytics = Boolean(analytics.ga4Id || analytics.adsId);
  return (
    <>
      <PageHero path="/privacy-policy" title="Privacy Policy" intro={`How ${site.legalEntity} collects, uses and protects information through ${site.name}.`} cta={false} />
      <LegalBody updated="December 11, 2026">
        <p>This Privacy Policy explains how {site.legalEntity} (&ldquo;we&rdquo;, &ldquo;us&rdquo;), which operates {site.name} at {site.domain}, handles personal information. It applies to this website and to calls with our sales representatives. By using the site you acknowledge this policy.</p>

        <h2>1. Who we are</h2>
        <p>{site.name} is an independent automotive entertainment sales and assistance business operated by {site.legalEntity}. We are not the subscription provider and we do not manage subscriber accounts. See our <Link href="/advertiser-disclosure">Advertiser Disclosure</Link> for the commercial relationships involved. You can reach us at <a href={site.phone.href}>{site.phone.display}</a>.</p>

        <h2>2. Information we collect</h2>
        <ul>
          <li><strong>Information you provide:</strong> your name, email address, inquiry category and message when you contact us through the website, and the details you share on the phone (for example, your vehicle, the package you are considering, and contact details).</li>
          <li><strong>Information collected automatically:</strong> your IP address, browser and device type, pages viewed, referring page, and the date and time of your visit, through standard web server logs.</li>
          <li><strong>Analytics and advertising measurement data</strong>, only if you accept these cookies (see Section 6).</li>
        </ul>
        <p>Please do not send payment card numbers, bank details, passwords or government ID numbers through the website. We will tell you the right place to provide payment details when you enroll.</p>

        <h2>3. How we use information</h2>
        <ul>
          <li>To respond to your inquiries and provide the sales assistance you ask for.</li>
          <li>To help you enroll through the provider&apos;s process when you choose to proceed.</li>
          <li>To operate, secure and improve the website and detect spam or abuse.</li>
          <li>To measure site and advertising performance, if you consent to analytics cookies.</li>
          <li>To meet legal, tax and record-keeping obligations and to handle disputes.</li>
        </ul>
        <p>We do not use your information for unrelated purposes, and we do not use it to make decisions that have legal or similarly significant effects about you through automated processing.</p>

        <h2>4. Contact form data</h2>
        <p>When you submit our contact form, the information you enter is transmitted over an encrypted connection to the service we use to receive and manage inquiries. We use it to reply to you. We apply basic spam protection (such as a hidden field and submission-timing checks), which do not collect additional personal information.</p>

        <h2>5. Telephone interactions</h2>
        {rec === true && <p>Calls to us may be recorded and monitored for quality, training and record-keeping. We tell you at the start of the call, and where the law requires your consent to record, we ask for it before recording.</p>}
        {rec === false && <p>We do not record inbound calls. Representatives may take notes about your inquiry so they can help you. Your carrier, and any call-handling or call-analytics service we use, may log call metadata such as the number, date and duration.</p>}
        {rec === undefined && <p>Representatives may take notes about your call so they can help you. Our telephone service provider, and any call-handling or call-analytics service we use, may log call metadata such as the calling number, date and duration. If we ever record the content of a call, we will tell you at the start of the call and, where the law requires, obtain your consent before recording.</p>}

        <h2>6. Cookies and analytics</h2>
        {hasAnalytics ? (
          <>
            <p>With your consent, we use Google Analytics and Google Ads measurement tags to understand how people use the site and how our advertising performs. These tags are not loaded unless you select &ldquo;Accept analytics&rdquo; on the banner. If you select &ldquo;Decline&rdquo;, they do not load. Your choice is stored in your browser&apos;s local storage on your device so we remember it.</p>
            <p>We also treat a Global Privacy Control browser signal as a decline: if your browser sends it, these tags do not load.</p>
            <p>Tapping a phone number on the site is recorded only as an interest signal. It is not treated as a completed call or purchase.</p>
          </>
        ) : (
          <p>This website does not currently load analytics or advertising measurement tags. If that changes, they will load only after you consent, and we will update this section.</p>
        )}
        <p>Our web host and our own pages may use strictly necessary technical storage (for example, to remember your cookie choice). You can clear it at any time in your browser settings. We do not respond to &ldquo;Do Not Track&rdquo; headers, but we honor Global Privacy Control as described above.</p>

        <h2>7. Third-party services and disclosure</h2>
        <p>We may disclose personal information to:</p>
        <ul>
          <li>Service providers that help us run the site and handle inquiries (for example, hosting, email, telephone and customer-relationship tools), who may use it only to provide services to us.</li>
          <li>The subscription provider, when you ask us to help you enroll or ask about your account.</li>
          <li>Google, only if you accept analytics and advertising cookies.</li>
          <li>Authorities or other parties when required by law or to protect rights, safety and security.</li>
          <li>A buyer or successor in a merger, acquisition or sale of our business.</li>
        </ul>
        <p>We do not sell your personal information for money. We do not share it for cross-context behavioral advertising except through the advertising measurement cookies you can accept or decline as described above. Because we do not knowingly use your personal information in other ways that count as a &ldquo;sale&rdquo; or &ldquo;sharing&rdquo; under U.S. state privacy laws, declining cookies is how you opt out.</p>
        <p>This website links to other sites, such as official account-management pages. Their privacy practices are their own.</p>

        <h2>8. Data retention</h2>
        <p>We keep personal information only as long as needed for the purposes in this policy, including to respond to you, to keep reasonable business and legal records, and to resolve disputes, and then we delete or de-identify it. Retention periods depend on the type of information and on legal requirements, so we do not publish a single fixed period.</p>

        <h2>9. Data security</h2>
        <p>We use reasonable administrative, technical and physical safeguards, including encrypted (HTTPS) connections and limiting access to information to people who need it. No method of transmission or storage is completely secure, and we cannot guarantee absolute security. We have not obtained any security or compliance certifications and make no claim of certification.</p>

        <h2>10. Your privacy rights</h2>
        <p>Depending on the state where you live (for example, California, Colorado, Connecticut, Virginia and others), you may have the right to:</p>
        <ul>
          <li>Know what personal information we collect, use, disclose and retain, and request a copy.</li>
          <li>Correct inaccurate personal information.</li>
          <li>Delete personal information, subject to legal exceptions.</li>
          <li>Opt out of the sale or sharing of personal information and of targeted advertising (see Sections 6 and 7).</li>
          <li>Not be treated unfavorably for exercising your rights.</li>
        </ul>
        <p>To make a request, call <a href={site.phone.href}>{site.phone.display}</a> and ask for a privacy request, or use the <Link href="/contact-us">contact page</Link> when the online form is available. We will verify your identity by matching information you give us with information we hold, and we will respond within the time required by law (generally within 45 days, which can be extended once where permitted). You may use an authorized agent, and we may require proof of authorization. If we deny a request, you may appeal by contacting us and asking for a review, and you may also contact your state attorney general.</p>
        <p><strong>California residents:</strong> in the past 12 months we have collected identifiers (name, email address, IP address), internet activity, and the information you give us about your inquiry; we have not sold personal information and we share it only as described in Section 7.</p>

        <h2>11. Children</h2>
        <p>Our services are for adults. We do not knowingly collect personal information from children under 16. If you believe a child has given us information, contact us and we will delete it.</p>

        <h2>12. Changes to this policy</h2>
        <p>We may update this policy. We will post the new version on this page with a new effective date. Material changes will be highlighted here.</p>

        <h2>13. Contact</h2>
        <p>{site.legalEntity}, doing business as {site.name}. Phone: <a href={site.phone.href}>{site.phone.display}</a>.</p>
      </LegalBody>
      <PageEnd location="privacy" cta={false} />
    </>
  );
}
