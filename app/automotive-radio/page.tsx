import Link from "next/link";
import { Antenna, Cpu, KeyRound, Radio, Settings2, Wallet } from "lucide-react";
import { PageEnd, PageHero, Section, SectionHead } from "@/components/PageShell";
import FeatureCard from "@/components/FeatureCard";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata("/automotive-radio");

export default function Page() {
  return (
    <>
      <PageHero path="/automotive-radio" title="Automotive radio, explained" intro="What subscription-based car radio is, how it works, and what to check about your vehicle before you sign up.">
        <Link href="/subscription-options" className="inline-flex min-h-14 items-center rounded-full border border-line bg-card/70 px-8 text-lg font-extrabold hover:border-accent">See subscription options</Link>
      </PageHero>

      <Section>
        <SectionHead title="What is subscription-based automotive radio?" intro="Standard AM/FM radio is free to receive. Subscription radio is a paid service that delivers additional channels to a compatible receiver in your vehicle. The channel lineup depends on the package you choose." />
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          <FeatureCard icon={Radio} title="How it works">A compatible receiver in your vehicle is activated on a subscription plan. Once active, it unlocks the channels included in that plan for as long as the subscription stays in good standing.</FeatureCard>
          <FeatureCard icon={Wallet} title="Subscription-based entertainment">You pay a recurring fee for the package. Prices, promotional periods, renewal prices and billing frequency vary, so we state them before you enroll.</FeatureCard>
          <FeatureCard icon={KeyRound} title="Activation requirements">Activation typically needs your receiver&apos;s identification number and a subscription account. A representative can tell you what is needed for your vehicle.</FeatureCard>
        </div>
      </Section>

      <Section tone="alt">
        <SectionHead title="Vehicle and receiver compatibility" intro="Not every vehicle is compatible, and we don't promise otherwise." />
        <div className="mt-10 grid gap-8 lg:grid-cols-2">
          <div className="rounded-3xl border border-line bg-card p-7">
            <Cpu className="h-8 w-8 text-accent" aria-hidden />
            <h3 className="mt-4 text-xl font-extrabold">What decides compatibility</h3>
            <ul className="prose-legal mt-3">
              <li>Your vehicle&apos;s make, model and model year.</li>
              <li>Whether a compatible receiver was installed at the factory.</li>
              <li>Whether an add-on tuner can be fitted to your vehicle.</li>
              <li>Whether the receiver can be activated on a current plan.</li>
            </ul>
          </div>
          <div className="rounded-3xl border border-line bg-card p-7">
            <Settings2 className="h-8 w-8 text-amber" aria-hidden />
            <h3 className="mt-4 text-xl font-extrabold">Equipment considerations</h3>
            <ul className="prose-legal mt-3">
              <li>Some vehicles need an aftermarket tuner or radio.</li>
              <li>An antenna may be required and, in some cases, professional installation.</li>
              <li>Equipment and installation costs are usually separate from the subscription fee.</li>
              <li>Signal can be limited in some places, such as parking structures and tunnels.</li>
            </ul>
          </div>
        </div>
        <div className="mt-8 flex gap-4 rounded-2xl border border-line bg-bg p-5 text-muted">
          <Antenna className="mt-1 h-6 w-6 shrink-0 text-accent" aria-hidden />
          <p>Tell us your vehicle on the phone and we&apos;ll help you work out what is likely to be needed. Final compatibility is confirmed by the provider during activation.</p>
        </div>
      </Section>
      <PageEnd location="automotive_radio" />
    </>
  );
}
