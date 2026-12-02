import Link from "next/link";
import Image from "next/image";
import { Mail, MapPin, Phone, Clock, Facebook, Instagram } from "lucide-react";
import { branches, hours, nav, practice, doctor, directionsUrl } from "@/lib/site";
import { services } from "@/lib/services";
import WhatsAppIcon from "./WhatsAppIcon";
import PatternRing from "./PatternRing";

export default function Footer() {
  const socials = Object.entries(practice.social).filter(([, url]) => !!url);
  return (
    <footer className="relative overflow-hidden bg-charcoal-900 text-sage-100">
      <div className="tri-band opacity-90" />
      <PatternRing className="pointer-events-none absolute -right-48 -top-24 h-[34rem] w-[34rem] opacity-[0.07]" />
      <div className="relative mx-auto max-w-7xl px-6 pb-10 pt-16">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Link href="/" className="flex items-center gap-3">
              <Image src="/images/bijli-emblem.png" alt="" width={56} height={56} className="h-14 w-14" />
              <span className="leading-none">
                <span className="block text-2xl font-extrabold tracking-[0.22em] text-white">BIJLI</span>
                <span className="block text-[0.65rem] font-semibold tracking-[0.32em] text-lime-300">MEDICAL CENTRE</span>
              </span>
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-sage-200/80">
              A family general practice led by {doctor.name}, caring for the communities of Osizweni, Madadeni and
              greater Newcastle. Walk-ins welcome.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={`https://wa.me/${practice.whatsapp.intl}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-4 py-2 text-sm font-bold text-charcoal-900 transition hover:brightness-110"
              >
                <WhatsAppIcon className="h-4 w-4" /> WhatsApp us
              </a>
              {socials.map(([name, url]) => (
                <a
                  key={name}
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={name}
                  className="grid h-9 w-9 place-items-center rounded-full border border-white/15 hover:bg-white/10"
                >
                  {name === "facebook" ? <Facebook className="h-4 w-4" /> : <Instagram className="h-4 w-4" />}
                </a>
              ))}
            </div>
          </div>

          <div className="lg:col-span-2">
            <h3 className="eyebrow text-lime-300">Explore</h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {nav.map((n) => (
                <li key={n.href}>
                  <Link href={n.href} className="text-sage-100/80 hover:text-white">
                    {n.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/book" className="text-sage-100/80 hover:text-white">Book an appointment</Link>
              </li>
              <li>
                <Link href="/privacy" className="text-sage-100/80 hover:text-white">Privacy Policy</Link>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="eyebrow text-lime-300">Services</h3>
            <ul className="mt-4 grid gap-2.5 text-sm">
              {services.slice(0, 8).map((s) => (
                <li key={s.slug}>
                  <Link href={`/services#${s.slug}`} className="text-sage-100/80 hover:text-white">
                    {s.title}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/services" className="font-semibold text-lime-300 hover:text-lime-200">All services →</Link>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="eyebrow text-lime-300">Visit &amp; contact</h3>
            <ul className="mt-4 space-y-4 text-sm">
              {branches.map((b) => (
                <li key={b.id} className="flex gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-lime-300" />
                  <a href={directionsUrl(b.mapQuery)} target="_blank" rel="noopener noreferrer" className="hover:text-white">
                    <span className="font-semibold text-white">
                      {b.name}
                      {b.status ? <span className="ml-2 text-xs font-medium text-lime-300">({b.status})</span> : null}
                    </span>
                    <br />
                    <span className="text-sage-100/75">{b.addressLines.join(", ")}</span>
                  </a>
                </li>
              ))}
              <li className="flex gap-3">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-lime-300" />
                <span>
                  <a href={`tel:${practice.phone.tel}`} className="hover:text-white">Tel/WhatsApp: {practice.phone.display}</a>
                  <br />
                  <a href={`tel:${practice.reception.tel}`} className="hover:text-white">Reception: {practice.reception.display}</a>
                </span>
              </li>
              <li className="flex gap-3">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-lime-300" />
                <a href={`mailto:${practice.email}`} className="break-all hover:text-white">{practice.email}</a>
              </li>
              <li className="flex gap-3">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-lime-300" />
                <span className="text-sage-100/80">
                  {hours.map((h) => (
                    <span key={h.day} className="block">
                      {h.day}: {h.time}
                    </span>
                  ))}
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-white/10 pt-6 text-xs text-sage-100/60 md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} {practice.name}. All rights reserved. · {doctor.name} · PR No: {doctor.prNumber}</p>
          <p>
            In a medical emergency, go to your nearest hospital emergency unit or call 10177. ·{" "}
            <Link href="/privacy" className="underline hover:text-white">Privacy</Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
