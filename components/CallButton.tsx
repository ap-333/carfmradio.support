"use client";

import { Phone } from "lucide-react";
import { site } from "@/lib/config";
import { track, trackCallTapConversion, type EventName } from "@/lib/analytics";

type Props = {
  label?: string;
  variant?: "primary" | "outline" | "ghost";
  size?: "md" | "lg";
  event?: Extract<EventName, "phone_call_click" | "hero_call_click" | "mobile_call_click">;
  location: string;
  className?: string;
  showIcon?: boolean;
};

const variants = {
  primary: "bg-amber text-[#1a1200] hover:bg-[#ffbb55] shadow-[0_8px_30px_-8px_rgba(242,169,59,.55)]",
  outline: "border border-line bg-card/60 text-ink hover:border-accent hover:bg-card",
  ghost: "text-ink hover:bg-card",
};

export default function CallButton({
  label = `Call ${site.phone.display}`,
  variant = "primary",
  size = "md",
  event = "phone_call_click",
  location,
  className = "",
  showIcon = true,
}: Props) {
  return (
    <a
      href={site.phone.href}
      onClick={() => {
        track(event, { location, link_url: site.phone.href });
        trackCallTapConversion();
      }}
      className={`inline-flex min-h-12 items-center justify-center gap-2.5 whitespace-nowrap rounded-full font-extrabold tracking-tight transition-colors ${
        size === "lg" ? "px-8 py-4 text-lg" : "px-6 py-3 text-base"
      } ${variants[variant]} ${className}`}
    >
      {showIcon && <Phone size={size === "lg" ? 22 : 18} strokeWidth={2.6} aria-hidden />}
      {label}
    </a>
  );
}
