import Link from "next/link";
import CallButton from "@/components/CallButton";

export const metadata = { title: "Page not found | Car FM Radio Support", robots: { index: false } };

export default function NotFound() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-28 text-center">
      <h1 className="text-4xl font-extrabold sm:text-5xl">We can&apos;t find that page</h1>
      <p className="mt-4 text-lg text-muted">The link may be old or mistyped. Head back home, or call us and we&apos;ll help directly.</p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link href="/" className="inline-flex min-h-12 items-center rounded-full border border-line px-6 font-bold">Go to homepage</Link>
        <CallButton location="404" />
      </div>
    </div>
  );
}
