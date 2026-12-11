import type { ReactNode } from "react";

/** Callout for details the owner must verify before publication. */
export function Verify({ children }: { children: ReactNode }) {
  return (
    <p className="!my-4 rounded-xl border border-amber/50 bg-amber/10 p-3 text-sm !text-amber">
      <strong className="!text-amber">Owner to verify before publication:</strong> {children}
    </p>
  );
}

export function LegalBody({ updated, children }: { updated: string; children: ReactNode }) {
  return (
    <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6">
      <p className="text-sm text-muted">Last updated: {updated}</p>
      <div className="prose-legal">{children}</div>
    </div>
  );
}
