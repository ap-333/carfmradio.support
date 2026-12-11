import Link from "next/link";
import {
  Radio, Route, Layers, Phone, Compass, FileCheck2, Car, BadgeDollarSign, CalendarClock, Gift, ListChecks,
  MessagesSquare, RefreshCw, ArrowUpCircle, ReceiptText, ExternalLink, UserRound, FileText, PackageSearch, Headset,
} from "lucide-react";
import Hero from "@/components/Hero";
import FeatureCard from "@/components/FeatureCard";
import FAQAccordion from "@/components/FAQAccordion";
import CallButton from "@/components/CallButton";
import { CabinScene, RoadScene, WaveScene } from "@/components/Art";
import { PageEnd, Section, SectionHead } from "@/components/PageShell";
import { faqs } from "@/lib/content";
import { buildMetadata, serviceJsonLd, webPageJsonLd } from "@/lib/seo";

export const metadata = buildMetadata("/");

const steps = [
  { icon: Phone, title: "Contact our team", text: "Speak with an independent sales representative about your requirements." },
  { icon: Compass, title: "Explore available options", text: "Understand available subscription packages, features, eligibility and pricing." },
  { icon: FileCheck2, title: "Complete enrollment", text: "Review the actual provider, pricing and subscription terms before proceeding through the applicable enrollment process." },
];

const newList = [
  [PackageSearch, "Explore available subscription packages."],
  [BadgeDollarSign, "Understand pricing and billing frequency."],
  [Car, "Check vehicle compatibility."],
  [Gift, "Explore available promotional offers."],
  [ListChecks, "Receive enrollment guidance."],
] as const;

const existingList = [
  [MessagesSquare, "General subscription inquiries."],
  [Layers, "Package information."],
  [ArrowUpCircle, "Upgrade inquiries."],
  [ReceiptText, "Billing and renewal information."],
  [ExternalLink, "Guidance toward official account-management resources."],
] as const;

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify([webPageJsonLd("/"), serviceJsonLd]) }} />
      <Hero />

      <Section>
        <SectionHead title="Entertainment that fits the way you drive" intro="Subscription radio can add channels and programming beyond standard broadcast radio. Here is what we can help you understand." />
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          <FeatureCard icon={Radio} title="In-Car Radio Entertainment" art={<CabinScene className="h-full w-full" title="Illustration of a vehicle infotainment display showing an audio level meter" />}>
            Subscription-based automotive listening gives you access to channels delivered to a compatible receiver in your vehicle, from music and talk to sports and news, depending on the package.
          </FeatureCard>
          <FeatureCard icon={Route} title="Entertainment for Every Journey" art={<RoadScene className="h-full w-full" title="Illustration of a road heading toward the horizon at dusk" />}>
            From the daily commute to a long road trip, in-car entertainment can make time behind the wheel more enjoyable. Coverage and content vary by package and location.
          </FeatureCard>
          <FeatureCard icon={Layers} title="Subscription Options" art={<WaveScene className="h-full w-full" title="Illustration of overlapping radio signal waves" />}>
            Different subscription packages offer different channel lineups, terms and prices. We help you compare what is available so you can choose with the details in front of you.
          </FeatureCard>
        </div>
      </Section>

      <Section tone="alt">
        <SectionHead title="How it works" intro="Three steps, and you see the provider and terms before you commit." />
        <ol className="mt-12 grid gap-6 md:grid-cols-3">
          {steps.map((s, i) => (
            <li key={s.title} className="relative rounded-3xl border border-line bg-card p-7">
              <span className="text-sm font-bold text-amber">Step {i + 1}</span>
              <s.icon className="mt-4 h-8 w-8 text-accent" aria-hidden />
              <h3 className="mt-4 text-xl font-extrabold">{s.title}</h3>
              <p className="mt-2 leading-relaxed text-muted">{s.text}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section>
        <div className="grid items-start gap-10 lg:grid-cols-2">
          <div>
            <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">Looking to Start a New Subscription?</h2>
            <p className="mt-4 text-lg text-muted">We&apos;ll help you work out what fits your vehicle and your budget.</p>
            <ul className="mt-8 space-y-4">
              {newList.map(([Icon, t]) => (
                <li key={t} className="flex items-center gap-4"><span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-accent/15 text-accent"><Icon size={20} aria-hidden /></span>{t}</li>
              ))}
            </ul>
            <div className="mt-9 flex flex-wrap gap-3">
              <CallButton label="CALL OUR SALES TEAM" location="home_new_customers" />
              <Link href="/new-customers" className="inline-flex min-h-12 items-center rounded-full border border-line px-6 font-bold hover:border-accent">New customer details</Link>
            </div>
          </div>
          <div id="existing" className="rounded-3xl border border-line bg-card p-7 sm:p-9">
            <h2 className="text-3xl font-extrabold tracking-tight">Need Assistance With Your Subscription?</h2>
            <ul className="mt-6 space-y-4">
              {existingList.map(([Icon, t]) => (
                <li key={t} className="flex items-center gap-4"><span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-amber/15 text-amber"><Icon size={20} aria-hidden /></span>{t}</li>
              ))}
            </ul>
            <p className="mt-6 text-sm leading-relaxed text-muted">
              We are an independent sales business. We cannot access your account, billing or cancellation records; those are managed by your provider.
            </p>
            <Link href="/existing-customers" className="mt-6 inline-flex min-h-12 items-center rounded-full border border-line px-6 font-bold hover:border-accent">Existing customer help</Link>
          </div>
        </div>
      </Section>

      <Section tone="alt">
        <SectionHead title="Why contact us" intro="What you can expect when you call." />
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {[
            [UserRound, "Independent Sales Assistance", "A real representative explains the options and answers your questions."],
            [FileText, "Clear Subscription Information", "Price, billing frequency and renewal terms stated plainly before you decide."],
            [PackageSearch, "Available Package Guidance", "Help comparing what is available so you can choose with confidence."],
            [Headset, "Direct Telephone Assistance", "Talk it through by phone rather than filling out forms and waiting."],
          ].map(([Icon, t, d]) => {
            const I = Icon as typeof UserRound;
            return (
              <article key={t as string} className="rounded-3xl border border-line bg-card p-6">
                <I className="h-7 w-7 text-accent" aria-hidden />
                <h3 className="mt-4 text-lg font-extrabold">{t as string}</h3>
                <p className="mt-2 text-muted">{d as string}</p>
              </article>
            );
          })}
        </div>
      </Section>

      <Section>
        <div className="grid gap-10 lg:grid-cols-[1fr_1.5fr]">
          <div>
            <SectionHead title="Common questions" intro="Straight answers about how subscription radio works and who we are." />
            <Link href="/faq" className="mt-6 inline-flex min-h-12 items-center rounded-full border border-line px-6 font-bold hover:border-accent">See all questions</Link>
          </div>
          <FAQAccordion items={faqs.slice(0, 5)} idPrefix="home-faq" />
        </div>
      </Section>

      <section className="mx-auto max-w-7xl px-4 pb-6 sm:px-6">
        <div className="relative overflow-hidden rounded-[2rem] border border-line bg-gradient-to-br from-[#1d0d45] to-card p-8 text-center sm:p-16">
          <div className="glow-blue pointer-events-none absolute inset-0" aria-hidden />
          <h2 className="relative mx-auto max-w-2xl text-3xl font-extrabold tracking-tight sm:text-5xl">Make Every Drive More Enjoyable.</h2>
          <p className="relative mx-auto mt-4 max-w-xl text-lg text-muted">Speak with our independent sales team to explore available automotive radio subscription options.</p>
          <CallButton label="CALL (888) 710-5975" location="home_final_cta" size="lg" className="relative mt-8" />
        </div>
      </section>
      <PageEnd location="home" cta={false} />
    </>
  );
}
