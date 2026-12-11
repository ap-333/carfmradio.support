"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { nav, site } from "@/lib/config";
import LogoMark from "./LogoMark";
import CallButton from "./CallButton";

export function Logo({ className = "", id = "eq-grad-h" }: { className?: string; id?: string }) {
  return (
    <Link href="/" aria-label={`${site.name} home`} className={`flex shrink-0 items-center gap-2.5 ${className}`}>
      <LogoMark id={id} className="h-11 w-auto shrink-0" />
      <span className="flex flex-col whitespace-nowrap leading-none">
        <span className="text-[0.95rem] font-extrabold tracking-[0.04em]">CAR FM RADIO</span>
        <span className="mt-1 text-[0.7rem] font-bold tracking-[0.36em] text-amber">SUPPORT</span>
      </span>
    </Link>
  );
}

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
    <header className="sticky top-0 z-40 border-b border-line bg-bg/85 pt-[env(safe-area-inset-top)] backdrop-blur-lg">
      <div className="mx-auto flex h-16 max-w-[90rem] items-center justify-between gap-3 px-4 sm:px-6 lg:h-[72px] xl:px-8">
        <Logo />
        <nav aria-label="Primary" className="hidden min-w-0 items-center gap-0.5 min-[1320px]:flex 2xl:gap-1">
          {nav.map((n) => {
            const active = pathname === n.href;
            return (
              <Link
                key={n.href}
                href={n.href}
                aria-current={active ? "page" : undefined}
                className={`whitespace-nowrap rounded-full px-2 py-2 text-[0.82rem] font-semibold transition-colors min-[1360px]:px-2.5 min-[1360px]:text-[0.85rem] 2xl:px-3 2xl:text-sm hover:text-ink ${
                  active ? "bg-card text-ink" : "text-muted"
                }`}
              >
                {n.label}
              </Link>
            );
          })}
        </nav>
        <div className="flex items-center gap-2">
          <div className="hidden shrink-0 lg:block">
            <CallButton label={`CALL ${site.phone.display}`} location="header" className="!py-2.5 text-sm" />
          </div>
          <button
            type="button"
            className="grid h-12 w-12 place-items-center rounded-full border border-line min-[1320px]:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <X aria-hidden /> : <Menu aria-hidden />}
          </button>
        </div>
      </div>
    </header>
    {open && (
      <div id="mobile-menu" className="fixed inset-x-0 top-[calc(4rem+env(safe-area-inset-top))] bottom-0 z-[39] lg:top-[calc(4.5rem+env(safe-area-inset-top))] overflow-y-auto overscroll-contain bg-bg px-4 pb-28 pt-4 min-[1320px]:hidden">
        <nav aria-label="Mobile">
          <ul className="divide-y divide-line">
            {nav.map((n) => (
              <li key={n.href}>
                <Link
                  href={n.href}
                  aria-current={pathname === n.href ? "page" : undefined}
                  className={`flex min-h-14 items-center text-lg font-bold ${pathname === n.href ? "text-accent" : ""}`}
                >
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    )}
    </>
  );
}
