import type { ReactNode } from "react";

export function LegalBody({ updated, children }: { updated: string; children: ReactNode }) {
  return (
    <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6">
      <p className="text-sm text-muted">Effective and last updated: {updated}</p>
      <div className="prose-legal">{children}</div>
    </div>
  );
}
