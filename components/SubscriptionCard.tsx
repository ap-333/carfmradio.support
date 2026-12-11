import { Check } from "lucide-react";
import type { Package } from "@/lib/config";

const rows = (p: Package): [string, string][] => [
  ["Subscription duration", p.duration],
  ["Regular price", p.regularPrice],
  ...(p.promotionalPrice ? ([["Promotional price", p.promotionalPrice]] as [string, string][]) : []),
  ["Renewal price", p.renewalPrice],
  ["Billing frequency", p.billingFrequency],
  ["Additional charges", p.additionalCharges],
  ["Eligibility", p.eligibility],
  ["Renewal conditions", p.renewalConditions],
];

export default function SubscriptionCard({ pkg }: { pkg: Package }) {
  return (
    <article className="flex flex-col rounded-3xl border border-line bg-card p-6 sm:p-8">
      <h3 className="text-2xl font-extrabold tracking-tight">{pkg.name}</h3>
      <p className="mt-2 text-muted">{pkg.description}</p>
      <ul className="mt-5 space-y-2">
        {pkg.features.map((f) => (
          <li key={f} className="flex gap-2.5">
            <Check className="mt-1 h-4 w-4 shrink-0 text-accent" aria-hidden />
            <span>{f}</span>
          </li>
        ))}
      </ul>
      <dl className="mt-6 divide-y divide-line border-t border-line">
        {rows(pkg).map(([k, v]) => (
          <div key={k} className="grid grid-cols-2 gap-3 py-3 text-sm">
            <dt className="font-bold">{k}</dt>
            <dd className="text-muted">{v}</dd>
          </div>
        ))}
      </dl>
    </article>
  );
}
