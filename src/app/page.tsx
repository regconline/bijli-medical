import Link from "next/link";
import { ArrowRight, HeartHandshake, MessageSquareQuote, ShieldCheck, Users, Mail, Phone } from "lucide-react";
import Hero from "@/components/Hero";
import Reveal from "@/components/Reveal";
import ServiceCard from "@/components/ServiceCard";
import BranchCard from "@/components/BranchCard";
import HoursCard from "@/components/HoursCard";
import DoctorPortrait from "@/components/DoctorPortrait";
import CtaBand from "@/components/CtaBand";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import { services } from "@/lib/services";
import { branches, doctor, practice, waLink } from "@/lib/site";
import { testimonials } from "@/lib/testimonials";

export default function Home() {
  const featured = services.filter((s) => s.featured);
  return (
    <>
      <Hero />

      {/* Intro */}
      <section className="mx-auto max-w-7xl px-5 py-24 md:px-6">
        <div className="grid gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <p className="eyebrow text-sage-600">Welcome to Bijli Medical Centre</p>
            <h2 className="mt-4 font-display text-4xl leading-tight text-charcoal-900 md:text-5xl">
              A family practice rooted in our community.
            </h2>
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-7">
            <p className="text-lg leading-relaxed text-charcoal-700">
              We believe good healthcare should be easy to reach. From our branch at the BP Osizweni Garage — and soon in
              Madadeni — we care for individuals and families with everyday medical needs, chronic conditions, minor
              procedures and workplace assessments, open seven days a week.
            </p>
            <div className="mt-10 grid gap-5 sm:grid-cols-3">
              {[
                { icon: HeartHandshake, t: "Respectful care", d: "Every patient is listened to and treated with dignity." },
                { icon: Users, t: "For the whole family", d: "Care for you and the people you love." },
                { icon: ShieldCheck, t: "Professional standards", d: "Ethical, confidential and patient-centred." },
              ].map(({ icon: I, t, d }) => (
                <div key={t} className="rounded-2xl bg-white p-5 ring-1 ring-sage-100">
                  <I className="h-6 w-6 text-sage-600" strokeWidth={1.75} />
                  <p className="mt-3 font-bold text-charcoal-900">{t}</p>
                  <p className="mt-1 text-sm text-charcoal-700/80">{d}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Featured services */}
      <section className="bg-paper py-24">
        <div className="mx-auto max-w-7xl px-5 md:px-6">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <Reveal>
              <p className="eyebrow text-sage-600">Our services</p>
              <h2 className="mt-4 max-w-xl font-display text-4xl leading-tight text-charcoal-900 md:text-5xl">
                Care for every stage of life.
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <Link href="/services" className="group inline-flex items-center gap-2 rounded-full bg-charcoal-900 px-6 py-3.5 font-bold text-white transition hover:bg-sage-800">
                View all 12 services <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </Reveal>
          </div>
          <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((s, i) => (
              <Reveal as="li" key={s.slug} delay={(i % 3) * 0.08}>
                <ServiceCard s={s} />
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* Doctor */}
      <section className="mx-auto max-w-7xl px-5 py-24 md:px-6">
        <div className="grid items-center gap-14 lg:grid-cols-2">
          <Reveal>
            <DoctorPortrait className="mx-auto max-w-md" />
          </Reveal>
          <Reveal delay={0.1}>
            <p className="eyebrow text-sage-600">Meet the doctor</p>
            <h2 className="mt-4 font-display text-4xl leading-tight text-charcoal-900 md:text-5xl">{doctor.name}</h2>
            <p className="mt-2 font-semibold text-sage-700">
              {doctor.title} · PR No: {doctor.prNumber}
            </p>
            {doctor.bio.map((p) => (
              <p key={p} className="mt-5 text-lg leading-relaxed text-charcoal-700">{p}</p>
            ))}
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/about" className="inline-flex items-center gap-2 rounded-full bg-sage-700 px-6 py-3.5 font-bold text-white hover:bg-sage-800">
                About the practice <ArrowRight className="h-4 w-4" />
              </Link>
              <Link href="/book" className="inline-flex items-center gap-2 rounded-full px-6 py-3.5 font-bold text-sage-800 ring-1 ring-sage-200 hover:bg-white">
                Book a consultation
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Locations + hours */}
      <section className="bg-sage-50 py-24">
        <div className="mx-auto max-w-7xl px-5 md:px-6">
          <Reveal>
            <p className="eyebrow text-sage-600">Find us</p>
            <h2 className="mt-4 max-w-2xl font-display text-4xl leading-tight text-charcoal-900 md:text-5xl">
              Two branches, one standard of care.
            </h2>
          </Reveal>
          <div className="mt-14 grid gap-6 lg:grid-cols-3">
            {branches.map((b, i) => (
              <Reveal key={b.id} delay={i * 0.1}>
                <BranchCard branch={b} />
              </Reveal>
            ))}
            <Reveal delay={0.2} className="flex flex-col gap-6">
              <HoursCard />
              <div className="rounded-[2rem] bg-charcoal-900 p-7 text-white">
                <h3 className="font-display text-2xl">Get in touch</h3>
                <ul className="mt-5 space-y-3 text-sm">
                  <li>
                    <a href={`tel:${practice.phone.tel}`} className="flex items-center gap-3 hover:text-lime-300">
                      <Phone className="h-4 w-4 text-lime-300" /> Tel/WhatsApp: {practice.phone.display}
                    </a>
                  </li>
                  <li>
                    <a href={`tel:${practice.reception.tel}`} className="flex items-center gap-3 hover:text-lime-300">
                      <Phone className="h-4 w-4 text-lime-300" /> Reception: {practice.reception.display}
                    </a>
                  </li>
                  <li>
                    <a href={`mailto:${practice.email}`} className="flex items-center gap-3 break-all hover:text-lime-300">
                      <Mail className="h-4 w-4 shrink-0 text-lime-300" /> {practice.email}
                    </a>
                  </li>
                  <li>
                    <a href={waLink()} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 hover:text-lime-300">
                      <WhatsAppIcon className="h-4 w-4 text-lime-300" /> Chat on WhatsApp
                    </a>
                  </li>
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="mx-auto max-w-7xl px-5 py-24 md:px-6">
        <Reveal className="text-center">
          <p className="eyebrow text-sage-600">Patient voices</p>
          <h2 className="mx-auto mt-4 max-w-2xl font-display text-4xl leading-tight text-charcoal-900 md:text-5xl">
            What our patients say
          </h2>
        </Reveal>
        {testimonials.length > 0 ? (
          <ul className="mt-14 grid gap-6 md:grid-cols-3">
            {testimonials.map((t, i) => (
              <Reveal as="li" key={i} delay={i * 0.08} className="rounded-[2rem] bg-white p-8 ring-1 ring-sage-100">
                <MessageSquareQuote className="h-8 w-8 text-lime-500" />
                <blockquote className="mt-4 text-lg leading-relaxed text-charcoal-800">“{t.quote}”</blockquote>
                <p className="mt-5 font-bold text-sage-700">{t.name}</p>
              </Reveal>
            ))}
          </ul>
        ) : (
          <Reveal delay={0.1} className="mx-auto mt-12 max-w-3xl rounded-[2rem] bg-white p-10 text-center ring-1 ring-sage-100">
            <MessageSquareQuote className="mx-auto h-10 w-10 text-lime-500" />
            <p className="mt-5 text-lg leading-relaxed text-charcoal-700">
              We&apos;re a growing practice and we value honest feedback. If you&apos;ve visited us, we&apos;d love to hear about
              your experience — approved patient stories will be shared here.
            </p>
            <div className="mt-7 flex flex-wrap justify-center gap-3">
              <a
                href={waLink("Hi Bijli Medical Centre, I'd like to share feedback about my visit.")}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-sage-700 px-6 py-3 font-bold text-white hover:bg-sage-800"
              >
                <WhatsAppIcon className="h-4 w-4" /> Share feedback
              </a>
              <a
                href={`mailto:${practice.email}?subject=${encodeURIComponent("Patient feedback")}`}
                className="inline-flex items-center gap-2 rounded-full px-6 py-3 font-bold text-sage-800 ring-1 ring-sage-200 hover:bg-sage-50"
              >
                <Mail className="h-4 w-4" /> Email us
              </a>
            </div>
          </Reveal>
        )}
      </section>

      <CtaBand />
    </>
  );
}
