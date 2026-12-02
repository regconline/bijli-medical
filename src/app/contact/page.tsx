import type { Metadata } from "next";
import Link from "next/link";
import { Mail, Phone } from "lucide-react";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import BranchCard from "@/components/BranchCard";
import EnquiryForm from "@/components/EnquiryForm";
import HoursCard from "@/components/HoursCard";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import { branches, practice, waLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact Us & Directions",
  description: "Contact Bijli Medical Centre — Osizweni branch at BP Osizweni Garage and Madadeni branch on Inkhosi Bungane Road, Newcastle. Call, WhatsApp, email or get directions.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  const quick = [
    { href: `tel:${practice.phone.tel}`, icon: Phone, label: "Telephone / WhatsApp", value: practice.phone.display },
    { href: `tel:${practice.reception.tel}`, icon: Phone, label: "Reception", value: practice.reception.display },
    { href: `mailto:${practice.email}`, icon: Mail, label: "Email", value: practice.email },
  ];
  return (
    <>
      <PageHero eyebrow="Contact us" title="We're easy to find — and happy to help." intro="Visit one of our branches, call, WhatsApp or send us a message." />

      <section className="mx-auto -mt-10 max-w-7xl px-5 md:px-6">
        <div className="relative grid gap-4 md:grid-cols-4">
          {quick.map(({ href, icon: I, label, value }) => (
            <a key={label} href={href} className="group rounded-2xl bg-white p-5 shadow-lg shadow-charcoal-900/5 ring-1 ring-sage-100 transition hover:-translate-y-1">
              <I className="h-5 w-5 text-sage-600" />
              <p className="mt-3 text-xs font-bold uppercase tracking-wider text-charcoal-700/60">{label}</p>
              <p className="mt-1 break-all font-semibold text-charcoal-900 group-hover:text-sage-700">{value}</p>
            </a>
          ))}
          <a href={waLink()} target="_blank" rel="noopener noreferrer" className="group rounded-2xl bg-[#25D366] p-5 text-charcoal-900 shadow-lg shadow-[#25D366]/20 transition hover:-translate-y-1">
            <WhatsAppIcon className="h-5 w-5" />
            <p className="mt-3 text-xs font-bold uppercase tracking-wider opacity-70">WhatsApp</p>
            <p className="mt-1 font-semibold">Start a chat →</p>
          </a>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-20 md:px-6">
        <Reveal>
          <p className="eyebrow text-sage-600">Our branches</p>
          <h2 className="mt-3 font-display text-4xl text-charcoal-900">Two locations in Newcastle</h2>
        </Reveal>
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {branches.map((b, i) => (
            <Reveal key={b.id} delay={i * 0.1}><BranchCard branch={b} /></Reveal>
          ))}
        </div>
      </section>

      <section className="bg-paper py-20">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 md:px-6 lg:grid-cols-[1.5fr_1fr]">
          <Reveal>
            <h2 className="font-display text-4xl text-charcoal-900">Send us a message</h2>
            <p className="mb-8 mt-2 text-charcoal-700/80">For general enquiries. To request an appointment, please use our <Link href="/book" className="font-semibold text-sage-700 underline">booking page</Link>.</p>
            <EnquiryForm mode="contact" />
          </Reveal>
          <Reveal delay={0.1}><HoursCard /></Reveal>
        </div>
      </section>
    </>
  );
}
