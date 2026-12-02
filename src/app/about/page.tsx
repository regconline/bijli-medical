import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BadgeCheck, HandHeart, HeartPulse, Lock, MapPin, Scale } from "lucide-react";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import DoctorPortrait from "@/components/DoctorPortrait";
import CtaBand from "@/components/CtaBand";
import { doctor } from "@/lib/site";

export const metadata: Metadata = {
  title: "About Us & Dr M.F.A. Bijli",
  description: "Learn about Bijli Medical Centre, our approach to patient care and our doctor, Dr M.F.A. Bijli (PR No: 1311026).",
  alternates: { canonical: "/about" },
};

const values = [
  { icon: HandHeart, t: "Compassion", d: "We treat every patient as we would our own family — with patience, kindness and respect." },
  { icon: MapPin, t: "Accessibility", d: "Convenient locations, walk-ins welcome and hours that include weekends." },
  { icon: Lock, t: "Confidentiality", d: "Your health information is private. We handle it with care and in line with POPIA." },
  { icon: Scale, t: "Integrity", d: "Honest advice and ethical practice in line with professional healthcare standards." },
  { icon: HeartPulse, t: "Whole-person care", d: "We look at your health as a whole, not just the symptom that brought you in." },
  { icon: BadgeCheck, t: "Quality", d: "Careful assessment and appropriate referral when specialist care is needed." },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About us"
        title="Close to home. Committed to your health."
        intro="Bijli Medical Centre was founded to bring dependable, accessible family healthcare to Osizweni, Madadeni and the greater Newcastle area."
      />

      <section className="mx-auto max-w-7xl px-5 py-24 md:px-6">
        <div className="grid gap-12 lg:grid-cols-2">
          <Reveal>
            <p className="eyebrow text-sage-600">Our approach</p>
            <h2 className="mt-4 font-display text-4xl leading-tight text-charcoal-900">Care that starts with listening.</h2>
          </Reveal>
          <Reveal delay={0.1} className="space-y-5 text-lg leading-relaxed text-charcoal-700">
            <p>
              Good healthcare begins with understanding the person in front of you. At Bijli Medical Centre we take the time to
              listen, explain your options clearly and involve you in decisions about your care.
            </p>
            <p>
              Our practice offers a broad range of general practice services — from check-ups and chronic care to minor procedures,
              IV drips and occupational assessments — so that many of your health needs can be met in one familiar place.
            </p>
            <p>
              The circular pattern in our logo reflects the community we serve: many people, connected, with care at the centre.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="bg-paper py-24">
        <div className="mx-auto max-w-7xl px-5 md:px-6">
          <Reveal>
            <p className="eyebrow text-sage-600">Our values</p>
            <h2 className="mt-4 font-display text-4xl text-charcoal-900">What you can expect from us</h2>
          </Reveal>
          <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {values.map(({ icon: I, t, d }, i) => (
              <Reveal as="li" key={t} delay={(i % 3) * 0.08} className="rounded-[1.75rem] bg-white p-7 ring-1 ring-sage-100">
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-sage-100 text-sage-700"><I className="h-6 w-6" strokeWidth={1.75} /></span>
                <h3 className="mt-5 font-display text-xl text-charcoal-900">{t}</h3>
                <p className="mt-2 text-charcoal-700/85">{d}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section id="doctor" className="mx-auto max-w-7xl scroll-mt-28 px-5 py-24 md:px-6">
        <div className="grid items-start gap-14 lg:grid-cols-[0.85fr_1.15fr]">
          <Reveal><DoctorPortrait /></Reveal>
          <Reveal delay={0.1}>
            <p className="eyebrow text-sage-600">Doctor profile</p>
            <h2 className="mt-4 font-display text-5xl text-charcoal-900">{doctor.name}</h2>
            <p className="mt-2 text-lg font-semibold text-sage-700">{doctor.title}</p>
            <dl className="mt-8 grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl bg-white p-5 ring-1 ring-sage-100">
                <dt className="text-xs font-bold uppercase tracking-wider text-sage-600">Professional registration</dt>
                <dd className="mt-1 font-display text-2xl text-charcoal-900">PR No: {doctor.prNumber}</dd>
              </div>
              <div className="rounded-2xl bg-white p-5 ring-1 ring-sage-100">
                <dt className="text-xs font-bold uppercase tracking-wider text-sage-600">Practises at</dt>
                <dd className="mt-1 font-display text-2xl text-charcoal-900">Osizweni &amp; Madadeni</dd>
              </div>
            </dl>
            <h3 className="mt-10 font-display text-2xl text-charcoal-900">Biography</h3>
            {doctor.bio.map((p) => (
              <p key={p} className="mt-4 text-lg leading-relaxed text-charcoal-700">{p}</p>
            ))}
            {doctor.qualifications.length > 0 && (
              <>
                <h3 className="mt-10 font-display text-2xl text-charcoal-900">Qualifications</h3>
                <ul className="mt-4 space-y-2">
                  {doctor.qualifications.map((q) => (
                    <li key={q} className="flex items-center gap-3 text-charcoal-700"><BadgeCheck className="h-5 w-5 text-lime-500" /> {q}</li>
                  ))}
                </ul>
              </>
            )}
            <Link href="/book" className="mt-10 inline-flex items-center gap-2 rounded-full bg-sage-700 px-7 py-4 font-bold text-white hover:bg-sage-800">
              Book with {doctor.name} <ArrowRight className="h-4 w-4" />
            </Link>
          </Reveal>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
