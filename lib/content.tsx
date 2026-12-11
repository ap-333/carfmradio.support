import Link from "next/link";
import type { QA } from "@/components/FAQAccordion";
import { commercial, site } from "./config";

export const faqs: QA[] = [
  {
    q: "What is automotive subscription radio?",
    a: "It is radio programming delivered to a compatible receiver in your vehicle for a recurring subscription fee. The content is typically commercial-free music, talk, sports and news channels that go beyond what standard AM/FM broadcasts carry, and the specific lineup depends on the package you choose.",
  },
  {
    q: "How does subscription-based radio work?",
    a: "A compatible receiver is built into your vehicle or added with aftermarket equipment. You activate that receiver on a subscription plan, and it then unlocks the channels included in your package. Billing continues on the schedule stated in your plan until the plan ends or is cancelled under its terms.",
  },
  {
    q: "Are all vehicles compatible?",
    a: "No. Compatibility depends on your vehicle's make, model, year and installed radio hardware. Some vehicles have a compatible receiver from the factory, some need an add-on, and some can't be supported. Tell us your vehicle and we'll help you check before you commit.",
  },
  {
    q: "What equipment might be required?",
    a: "That depends on your vehicle. It may be a factory-installed receiver, a vehicle-specific tuner module, or an aftermarket radio and antenna. Equipment, installation and activation fees may be separate from the subscription price, and we'll tell you about any that apply.",
  },
  {
    q: "What subscription options are available?",
    a: (
      <>
        Packages differ by channel lineup, term length and price. Current packages and prices are listed on our{" "}
        <Link className="font-semibold text-accent underline" href="/subscription-options">Subscription Options</Link> page
        and confirmed by a representative before you enroll.
      </>
    ),
  },
  {
    q: "How do I explore package pricing?",
    a: `Call ${site.phone.display} and ask for the regular price, any promotional price, the renewal price, the billing frequency and any additional charges for the package you're considering. We'll give you the figures before you pay, and you can ask for them in writing.`,
  },
  {
    q: "Are promotional offers available?",
    a: "Offers change and have conditions such as eligibility, a limited term and a different renewal price. We'll tell you whether a promotion applies to you, what it costs after it ends, and when it expires. We never present an offer without stating its terms.",
  },
  {
    q: "How does subscription renewal work?",
    a: "Many subscriptions renew automatically at the renewal price when the term ends, which can differ from the introductory price. Always confirm the renewal price, renewal date, billing frequency and cancellation steps before you enroll.",
  },
  {
    q: "How can I contact a representative?",
    a: (
      <>
        Call <a className="font-semibold text-accent underline" href={site.phone.href}>{site.phone.display}</a> or send an
        inquiry from our <Link className="font-semibold text-accent underline" href="/contact-us">Contact Us</Link> page.
      </>
    ),
  },
  {
    q: "Does this website provide official account access?",
    a: (
      <>
        No. We cannot see, change or cancel your account, billing or subscription records. Those are handled by the
        provider that manages your account. See{" "}
        <Link className="font-semibold text-accent underline" href="/existing-customers">Existing Customers</Link> for directions.
      </>
    ),
  },
  {
    q: "Who operates this website?",
    a: `${site.name} is operated by ${site.legalEntity}, an independent automotive entertainment sales and assistance business.`,
  },
  {
    q: "Is this website affiliated with an automotive manufacturer or broadcaster?",
    a: (
      <>
        No. We are not the official website of any broadcaster, automotive manufacturer or subscription provider, and we
        are not affiliated with or endorsed by one unless expressly stated. Details of who provides the subscription are on
        our <Link className="font-semibold text-accent underline" href="/advertiser-disclosure">Advertiser Disclosure</Link> page.
      </>
    ),
  },
  {
    q: "Will I know who the provider is before I pay?",
    a: "Yes. We identify the subscription provider, who takes your payment and who manages your account before you agree to anything, and you can ask for those details in writing.",
  },
];

export const accountDirections = commercial.accountSupportUrl || commercial.accountSupportPhone;
