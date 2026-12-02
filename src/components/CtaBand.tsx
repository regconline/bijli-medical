import Link from "next/link";
import { CalendarCheck, Phone } from "lucide-react";
import { practice, waLink } from "@/lib/site";
import WhatsAppIcon from "./WhatsAppIcon";
import PatternRing from "./PatternRing";
import Reveal from "./Reveal";

export default function CtaBand() {
  return (
    <section className="px-5 py-20 md:px-6">
      <Reveal className="relative mx-auto max-w-7xl overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-sage-700 via-sage-800 to-charcoal-900 px-8 py-14 text-white md:px-16 md:py-16">
        <PatternRing className="pointer-events-none absolute -bottom-40 -right-24 h-[28rem] w-[28rem] opacity-30" />
        <div className="relative max-w-2xl">
          <p className="eyebrow text-lime-300">We&apos;re here for you</p>
          <h2 className="mt-3 font-display text-3xl leading-tight md:text-5xl">Ready to see the doctor?</h2>
          <p className="mt-4 text-sage-100/85">
            Send an appointment request, message us on WhatsApp or simply walk in during operating hours.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/book" className="inline-flex items-center gap-2 rounded-full bg-lime-300 px-6 py-3.5 font-bold text-charcoal-900 transition hover:-translate-y-0.5 hover:bg-lime-200">
              <CalendarCheck className="h-5 w-5" /> Book now
            </Link>
            <a href={waLink("Hi Bijli Medical Centre, I would like to book an appointment.")} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full bg-white/10 px-6 py-3.5 font-bold ring-1 ring-white/25 transition hover:bg-white/20">
              <WhatsAppIcon /> WhatsApp
            </a>
            <a href={`tel:${practice.phone.tel}`} className="inline-flex items-center gap-2 rounded-full bg-white/10 px-6 py-3.5 font-bold ring-1 ring-white/25 transition hover:bg-white/20">
              <Phone className="h-5 w-5" /> {practice.phone.display}
            </a>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
