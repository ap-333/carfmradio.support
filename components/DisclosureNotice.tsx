import Link from "next/link";
import { ShieldCheck } from "lucide-react";
import { commercial, footerDisclosure, relationshipLabels, site } from "@/lib/config";

const NOT_SET =
  "Stated to you on the phone and confirmed in writing before you pay.";

/** Short independent-business notice. Shown under the hero and on every page. */
export function DisclosureNotice({ className = "" }: { className?: string }) {
  return (
    <aside
      aria-label="Independent business disclosure"
      className={`flex gap-3 rounded-2xl border border-line bg-bg2/80 p-4 text-sm leading-relaxed text-muted ${className}`}
    >
      <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-accent" aria-hidden />
      <p>
        <strong className="text-ink">Independent business.</strong> {site.name} is operated by {site.legalEntity}. This
        is not the official website of any broadcaster, automotive manufacturer or subscription provider, and we are not
        affiliated with or endorsed by any of them unless expressly stated.{" "}
        <Link href="/advertiser-disclosure" className="font-semibold text-accent underline underline-offset-4">
          See who provides the subscription
        </Link>
        .
      </p>
    </aside>
  );
}

export function FooterDisclosure() {
  return <p className="text-sm leading-relaxed text-muted">{footerDisclosure}</p>;
}

const yn = (v: boolean | undefined, yes: string, no: string) => (v === undefined ? NOT_SET : v ? yes : no);

/** Full commercial-relationship table. Used on the disclosure, options and new-customer pages. */
export function CommercialDisclosure({ heading = true }: { heading?: boolean }) {
  const authorized = commercial.isAuthorizedRepresentative;
  const rows: [string, string][] = [
    ["Who provides the subscription", commercial.providerName ?? NOT_SET],
    [
      "Our relationship to the provider",
      commercial.relationshipType ? relationshipLabels[commercial.relationshipType] : NOT_SET,
    ],
    [
      "Authorized representative?",
      authorized
        ? "Yes, under a written agreement. Our authority is limited to what that agreement allows."
        : "No. We do not claim to be an authorized dealer, official representative or exclusive partner.",
    ],
    [
      "Do we earn a commission or fee?",
      yn(commercial.receivesCommission, "Yes. We may be paid by the provider or a partner when you subscribe.", "No."),
    ],
    ["Who receives your payment", commercial.paymentRecipient ?? NOT_SET],
    ["Who fulfills the subscription", commercial.fulfilledBy ?? NOT_SET],
    ["Who manages your account after enrollment", commercial.accountManagedBy ?? NOT_SET],
  ];
  return (
    <section aria-labelledby={heading ? "commercial-heading" : undefined} className="rounded-3xl border border-line bg-card p-6 sm:p-8">
      {heading && (
        <h2 id="commercial-heading" className="text-xl font-extrabold tracking-tight sm:text-2xl">
          Who you are buying from
        </h2>
      )}
      <p className="mt-2 text-muted">
        Before you commit to any purchase, you should know who provides the subscription, who takes your payment and
        who looks after your account. Here is how it works with {site.name}.
      </p>
      <dl className="mt-6 divide-y divide-line">
        {rows.map(([k, v]) => (
          <div key={k} className="grid gap-1 py-4 sm:grid-cols-[16rem_1fr] sm:gap-6">
            <dt className="font-bold">{k}</dt>
            <dd className="text-muted">{v}</dd>
          </div>
        ))}
      </dl>
      <p className="mt-2 text-sm text-muted">
        We state the provider&apos;s name, the price, the billing frequency and the renewal terms to you before any payment, and
        you can ask us to put them in writing.
      </p>
    </section>
  );
}
