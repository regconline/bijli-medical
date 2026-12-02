import Link from "next/link";
import { ArrowLeft, CalendarCheck } from "lucide-react";
import PatternRing from "@/components/PatternRing";

export default function NotFound() {
  return (
    <section className="relative overflow-hidden px-5 py-28 md:px-6">
      <PatternRing className="pointer-events-none absolute left-1/2 top-1/2 h-[42rem] w-[42rem] -translate-x-1/2 -translate-y-1/2 animate-[spin_120s_linear_infinite] opacity-[0.12]" />
      <div className="relative mx-auto max-w-xl text-center">
        <p className="font-display text-[7rem] leading-none text-sage-600">404</p>
        <h1 className="mt-4 font-display text-4xl text-charcoal-900">This page needs a check-up.</h1>
        <p className="mt-4 text-lg text-charcoal-700">The page you&apos;re looking for doesn&apos;t exist or has moved. Let&apos;s get you back on track.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link href="/" className="inline-flex items-center gap-2 rounded-full bg-sage-700 px-6 py-3.5 font-bold text-white hover:bg-sage-800"><ArrowLeft className="h-4 w-4" /> Back home</Link>
          <Link href="/book" className="inline-flex items-center gap-2 rounded-full px-6 py-3.5 font-bold text-sage-800 ring-1 ring-sage-200 hover:bg-white"><CalendarCheck className="h-4 w-4" /> Book now</Link>
        </div>
      </div>
    </section>
  );
}
