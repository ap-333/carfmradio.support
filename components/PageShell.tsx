import Link from "next/link";
import type { ReactNode } from "react";
import { ChevronRight } from "lucide-react";
import { absUrl, crumbLabels, related, site } from "@/lib/config";
import { webPageJsonLd } from "@/lib/seo";
import CallButton from "./CallButton";
import { DisclosureNotice } from "./DisclosureNotice";

export function Breadcrumbs({ path }: { path: string }) {
  const items = [
    { name: "Home", href: "/" },
    { name: crumbLabels[path] ?? "Page", href: path },
  ];
  const ld = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: absUrl(it.href),
    })),
  };
  return (
    <nav aria-label="Breadcrumb" className="text-sm text-muted">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <ol className="flex items-center gap-1.5">
        <li><Link href="/" className="inline-flex min-h-11 items-center hover:text-ink">Home</Link></li>
        <li aria-hidden><ChevronRight size={14} /></li>
        <li aria-current="page" className="font-semibold text-ink">{items[1].name}</li>
      </ol>
    </nav>
  );
}

export function PageHero({
  path,
  title,
  intro,
  cta = true,
  children,
}: {
  path: string;
  title: string;
  intro: string;
  cta?: boolean;
  children?: ReactNode;
}) {
  return (
    <section className="relative overflow-hidden border-b border-line bg-bg2">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageJsonLd(path)) }} />
      <div className="glow-blue pointer-events-none absolute inset-0 opacity-60" aria-hidden />
      <div className="relative mx-auto max-w-7xl px-4 pb-14 pt-6 sm:px-6 sm:pb-20">
        <Breadcrumbs path={path} />
        <h1 className="mt-8 max-w-3xl text-4xl font-extrabold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">{title}</h1>
        <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted">{intro}</p>
        {cta && (
          <div className="mt-8 flex flex-wrap gap-3">
            <CallButton location={`${path}_hero`} size="lg" />
            {children}
          </div>
        )}
      </div>
      <div className="dial-rule" aria-hidden />
    </section>
  );
}

export function Section({
  children,
  className = "",
  tone = "base",
  id,
}: {
  children: ReactNode;
  className?: string;
  tone?: "base" | "alt";
  id?: string;
}) {
  return (
    <section id={id} className={`${tone === "alt" ? "bg-bg2" : ""} ${className}`}>
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20">{children}</div>
    </section>
  );
}

export function SectionHead({ title, intro }: { title: string; intro?: string }) {
  return (
    <div className="max-w-2xl">
      <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">{title}</h2>
      {intro && <p className="mt-4 text-lg leading-relaxed text-muted">{intro}</p>}
    </div>
  );
}

export function CtaBand({
  title = "Questions? Talk to a person.",
  text = "Our independent sales team can walk you through available options.",
  location,
}: {
  title?: string;
  text?: string;
  location: string;
}) {
  return (
    <section className="mx-auto max-w-7xl px-4 sm:px-6">
      <div className="relative overflow-hidden rounded-[2rem] border border-line bg-card p-8 sm:p-12">
        <div className="glow-blue pointer-events-none absolute -right-20 -top-20 h-80 w-80" aria-hidden />
        <div className="relative flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div className="max-w-xl">
            <h2 className="text-2xl font-extrabold tracking-tight sm:text-3xl">{title}</h2>
            <p className="mt-2 text-muted">{text}</p>
          </div>
          <CallButton location={location} size="lg" className="shrink-0" />
        </div>
      </div>
    </section>
  );
}

/** Wrapper every page uses: content, then CTA band and disclosure. */
export function PageEnd({ location, cta = true }: { location: string; cta?: boolean }) {
  const links = related[location] ?? [];
  return (
    <>
      {links.length > 0 && (
        <nav aria-label="Related pages" className="mx-auto max-w-7xl px-4 pb-14 sm:px-6">
          <h2 className="text-xl font-extrabold tracking-tight">Keep exploring</h2>
          <ul className="mt-5 grid gap-4 md:grid-cols-3">
            {links.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="block h-full rounded-2xl border border-line bg-card p-5 transition-colors hover:border-accent">
                  <span className="font-extrabold">{l.label}</span>
                  <span className="mt-1 block text-sm text-muted">{l.blurb}</span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
      {cta && <CtaBand location={location} />}
      <div className="mx-auto mt-10 max-w-7xl px-4 sm:px-6">
        <DisclosureNotice />
      </div>
    </>
  );
}
