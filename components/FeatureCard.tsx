import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";

export default function FeatureCard({
  icon: Icon,
  title,
  children,
  art,
}: {
  icon: LucideIcon;
  title: string;
  children: ReactNode;
  art?: ReactNode;
}) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-3xl border border-line bg-card">
      {art && <div className="aspect-[3/2] overflow-hidden border-b border-line">{art}</div>}
      <div className="flex flex-1 flex-col p-6 sm:p-7">
        <span className="grid h-11 w-11 place-items-center rounded-xl bg-accent/15 text-accent">
          <Icon size={22} aria-hidden />
        </span>
        <h3 className="mt-5 text-xl font-extrabold tracking-tight">{title}</h3>
        <div className="mt-2 leading-relaxed text-muted">{children}</div>
      </div>
    </article>
  );
}
