"use client";

import { Phone } from "lucide-react";
import { site } from "@/lib/config";
import { track, trackCallTapConversion } from "@/lib/analytics";

export default function MobileCallBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-50 border-t border-line bg-bg/95 px-3 pb-[max(.75rem,env(safe-area-inset-bottom))] pt-3 backdrop-blur-lg lg:hidden">
      <a
        href={site.phone.href}
        onClick={() => {
          track("mobile_call_click", { location: "mobile_call_bar", link_url: site.phone.href });
          trackCallTapConversion();
        }}
        className="flex min-h-14 items-center justify-center gap-3 rounded-full bg-amber text-lg font-extrabold text-[#1a1200]"
      >
        <Phone size={22} strokeWidth={2.6} aria-hidden />
        Call {site.phone.display}
      </a>
    </div>
  );
}
