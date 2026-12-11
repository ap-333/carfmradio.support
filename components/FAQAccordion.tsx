"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

export type QA = { q: string; a: React.ReactNode };

export default function FAQAccordion({ items, idPrefix = "faq" }: { items: QA[]; idPrefix?: string }) {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <div className="divide-y divide-line overflow-hidden rounded-3xl border border-line bg-card">
      {items.map((it, i) => {
        const isOpen = open === i;
        return (
          <div key={it.q}>
            <h3>
              <button
                type="button"
                id={`${idPrefix}-q-${i}`}
                aria-expanded={isOpen}
                aria-controls={`${idPrefix}-a-${i}`}
                onClick={() => setOpen(isOpen ? null : i)}
                className="flex min-h-16 w-full items-center justify-between gap-4 px-5 py-4 text-left text-base font-bold sm:px-7 sm:text-lg"
              >
                {it.q}
                <ChevronDown aria-hidden className={`h-5 w-5 shrink-0 text-accent transition-transform ${isOpen ? "rotate-180" : ""}`} />
              </button>
            </h3>
            <div
              id={`${idPrefix}-a-${i}`}
              role="region"
              aria-labelledby={`${idPrefix}-q-${i}`}
              hidden={!isOpen}
              className="px-5 pb-6 leading-relaxed text-muted sm:px-7"
            >
              {it.a}
            </div>
          </div>
        );
      })}
    </div>
  );
}
