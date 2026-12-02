import type { Metadata } from "next";
import Link from "next/link";
import { AlertTriangle } from "lucide-react";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import ServiceCard from "@/components/ServiceCard";
import CtaBand from "@/components/CtaBand";
import { services } from "@/lib/services";

export const metadata: Metadata = {
  title: "Medical Services",
  description:
    "Check-ups and blood tests, acute and chronic care, minor procedures, pain management, IV drips, PDP and pre-employment assessments, circumcision and more at Bijli Medical Centre, Newcastle.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  const available = services.filter((s) => s.status !== "coming-soon");
  const soon = services.filter((s) => s.status === "coming-soon");
  return (
    <>
      <PageHero
        eyebrow="Our services"
        title="Comprehensive care under one roof."
        intro="From routine check-ups to minor procedures and workplace assessments — here's how we can help you and your family."
      />
      <section className="mx-auto max-w-7xl px-5 py-20 md:px-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <Reveal>
            <h2 className="font-display text-3xl text-charcoal-900 md:text-4xl">Available now</h2>
            <p className="mt-2 text-charcoal-700/80">{available.length} services you can book or walk in for today.</p>
          </Reveal>
          <nav aria-label="Jump to service" className="flex flex-wrap gap-2">
            {services.map((s) => (
              <Link key={s.slug} href={`#${s.slug}`} className="rounded-full bg-white px-3 py-1.5 text-xs font-semibold text-charcoal-700 ring-1 ring-sage-100 hover:ring-sage-400">
                {s.title.replace("Medical ", "")}
              </Link>
            ))}
          </nav>
        </div>
        <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {available.map((s, i) => (
            <Reveal as="li" key={s.slug} delay={(i % 3) * 0.06}>
              <ServiceCard s={s} detailed />
            </Reveal>
          ))}
        </ul>

        <Reveal className="mt-20">
          <h2 className="font-display text-3xl text-charcoal-900 md:text-4xl">Coming soon</h2>
          <p className="mt-2 text-charcoal-700/80">New dedicated clinics we&apos;re preparing for our community.</p>
        </Reveal>
        <ul className="mt-10 grid gap-5 sm:grid-cols-2">
          {soon.map((s, i) => (
            <Reveal as="li" key={s.slug} delay={i * 0.06}>
              <ServiceCard s={s} detailed />
            </Reveal>
          ))}
        </ul>

        <Reveal className="mt-16 flex gap-4 rounded-3xl bg-charcoal-900 p-6 text-sm text-white md:p-8">
          <AlertTriangle className="h-6 w-6 shrink-0 text-lime-300" />
          <p>
            <strong>Emergencies:</strong> Bijli Medical Centre is a general practice and is not an emergency unit. For
            life-threatening emergencies, go to your nearest hospital or call an ambulance on 10177 (or 112 from a cellphone).
          </p>
        </Reveal>
      </section>
      <CtaBand />
    </>
  );
}
