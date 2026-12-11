import Link from "next/link";
import CallButton from "./CallButton";
import { DashboardScene } from "./Art";
import { DisclosureNotice } from "./DisclosureNotice";

export default function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-line">
      <div className="absolute inset-0 hidden lg:block" aria-hidden>
        <DashboardScene className="h-full w-full object-cover lg:[mask-image:linear-gradient(90deg,transparent_0%,transparent_28%,#000_62%)]" title="" />
        <div className="absolute inset-0 bg-gradient-to-t from-bg via-bg/40 to-bg/70 lg:bg-gradient-to-r lg:from-bg lg:via-bg/60 lg:to-transparent" />
      </div>
      <div className="relative mx-auto max-w-7xl px-4 pb-10 pt-16 sm:px-6 sm:pt-24 lg:pb-14 lg:pt-32">
        <h1 className="max-w-3xl text-[2.6rem] font-extrabold leading-[1.04] tracking-tight sm:text-6xl lg:text-7xl">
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
            className="inline-flex min-h-14 items-center justify-center rounded-full border border-line bg-card/70 px-8 py-4 text-lg font-extrabold backdrop-blur transition-colors hover:border-accent"
          >
            Explore Subscription Options
          </Link>
        </div>
        <div className="mt-10 overflow-hidden rounded-3xl border border-line lg:hidden">
          <DashboardScene className="aspect-[16/10] w-full" title="Illustration of a car dashboard with a radio display at dusk" />
        </div>
        <DisclosureNotice className="mt-6 max-w-2xl bg-bg/80 lg:mt-10 backdrop-blur" />
      </div>
      <div className="dial-rule" aria-hidden />
    </section>
  );
}
