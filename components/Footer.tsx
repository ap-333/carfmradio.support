import Link from "next/link";
import { Phone } from "lucide-react";
import { footerCols, site } from "@/lib/config";
import { Logo } from "./Header";
import { FooterDisclosure } from "./DisclosureNotice";

function Col({ title, links }: { title: string; links: readonly { label: string; href: string }[] }) {
  return (
    <div>
      <h2 className="text-sm font-extrabold text-ink">{title}</h2>
      <ul className="mt-3">
        {links.map((l) => (
          <li key={l.href}>
            <Link href={l.href} className="inline-flex min-h-11 items-center text-muted transition-colors hover:text-ink">
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Footer() {
  return (
    <footer className="mt-24 border-t border-line bg-bg2">
      <div className="dial-rule" aria-hidden />
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <Logo id="eq-grad-f" />
            <p className="mt-4 max-w-xs text-muted">
              Independent sales and assistance for people exploring automotive radio subscriptions.
            </p>
          </div>
          <Col title="Explore" links={footerCols.explore} />
          <Col title="Support" links={footerCols.support} />
          <div>
            <h2 className="text-sm font-extrabold text-ink">Contact</h2>
            <ul className="mt-4 space-y-3 text-muted">
              <li>
                <span className="block text-sm">Phone</span>
                <a href={site.phone.href} className="inline-flex min-h-11 items-center gap-2 font-bold text-ink hover:text-amber">
                  <Phone size={16} aria-hidden /> {site.phone.display}
                </a>
              </li>
              <li>
                <span className="block text-sm">Legal company</span>
                <span className="font-semibold text-ink">{site.legalEntity}</span>
              </li>
              <li>
                <span className="block text-sm">Business address</span>
                <address className="not-italic font-semibold text-ink">
                  {site.address.line1}<br />
                  {site.address.city}, {site.address.region} {site.address.postalCode}
                </address>
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-12 rounded-2xl border border-line bg-bg p-5">
          <FooterDisclosure />
        </div>
        <div className="mt-8 flex flex-col gap-4 border-t border-line pt-6 text-sm text-muted md:flex-row md:items-center md:justify-between">
          <p>© {site.copyrightYear} {site.legalEntity}. All Rights Reserved.</p>
          <ul className="flex flex-wrap gap-x-6">
            {footerCols.legal.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="inline-flex min-h-11 items-center hover:text-ink">{l.label}</Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
