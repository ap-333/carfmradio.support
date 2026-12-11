import Link from "next/link";
import CallButton from "./CallButton";
import { DashboardScene } from "./Art";
import { DisclosureNotice } from "./DisclosureNotice";

export default function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-line">
      <div className="glow-blue pointer-events-none absolute inset-0 opacity-70" aria-hidden />
      <div className="relative mx-auto max-w-7xl px-4 pb-10 pt-12 sm:px-6 sm:pt-20 lg:pb-14 lg:pt-24">
        <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_1fr] lg:gap-14">
          <div>
            <h1 className="text-[2.6rem] font-extrabold leading-[1.04] tracking-tight sm:text-6xl xl:text-7xl">
              Bring More Entertainment to Every Drive.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-[#d6cfe6] sm:text-xl">
              Explore automotive radio subscription options, discover available entertainment packages and get assistance
              from an independent sales representative.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <CallButton event="hero_call_click" location="hero" size="lg" />
              <Link
                href="/subscription-options"
                className="inline-flex min-h-14 items-center justify-center whitespace-nowrap rounded-full border border-line bg-card/70 px-8 py-4 text-lg font-extrabold transition-colors hover:border-accent"
              >
                Explore Subscription Options
              </Link>
            </div>
          </div>

          {/* The artwork has its own space: nothing is layered over the animated radio screen. */}
          <div className="relative overflow-hidden rounded-3xl border border-line bg-bg2 shadow-[0_30px_80px_-30px_rgba(138,77,255,.55)]">
            <DashboardScene className="block aspect-[800/520] w-full" title="Illustration of a car dashboard with an animated FM radio display at dusk" />
          </div>
        </div>

        <DisclosureNotice className="mt-10 max-w-3xl bg-bg/80 backdrop-blur" />
      </div>
      <div className="dial-rule" aria-hidden />
    </section>
  );
}
