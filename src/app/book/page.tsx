import type { Metadata } from "next";
import { Phone, Clock3, MessageCircle } from "lucide-react";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import EnquiryForm from "@/components/EnquiryForm";
import HoursCard from "@/components/HoursCard";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import { practice, waLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Book an Appointment",
  description: "Request an appointment at Bijli Medical Centre in Osizweni or Madadeni, Newcastle — online, on WhatsApp or by phone.",
  alternates: { canonical: "/book" },
};

export default async function BookPage({ searchParams }: { searchParams: Promise<{ service?: string }> }) {
  const { service } = await searchParams;
  return (
    <>
      <PageHero
        eyebrow="Book now"
        title="Request an appointment."
        intro="Fill in the form and our team will contact you to confirm your appointment. Prefer to chat? WhatsApp or call us — walk-ins are also welcome."
      />
      <section className="mx-auto max-w-7xl px-5 py-20 md:px-6">
        <div className="grid gap-10 lg:grid-cols-[1.5fr_1fr]">
          <Reveal>
            <EnquiryForm mode="booking" defaultService={service} />
          </Reveal>
          <Reveal delay={0.1} className="space-y-6">
            <div className="rounded-[2rem] bg-[#e9f7ee] p-7 ring-1 ring-[#25D366]/25">
              <WhatsAppIcon className="h-8 w-8 text-[#128C7E]" />
              <h2 className="mt-4 font-display text-2xl text-charcoal-900">Book on WhatsApp</h2>
              <p className="mt-2 text-charcoal-700">Send us a message with your name, preferred branch, date and time.</p>
              <a
                href={waLink("Hi Bijli Medical Centre, I would like to book an appointment.\nName:\nPreferred branch (Osizweni/Madadeni):\nPreferred date & time:\nService:")}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#25D366] px-6 py-3 font-bold text-charcoal-900 hover:brightness-105"
              >
                <MessageCircle className="h-5 w-5" /> Chat {practice.whatsapp.display}
              </a>
            </div>
            <div className="rounded-[2rem] bg-white p-7 ring-1 ring-sage-100">
              <Phone className="h-7 w-7 text-sage-600" />
              <h2 className="mt-4 font-display text-2xl text-charcoal-900">Book by phone</h2>
              <div className="mt-4 grid gap-2">
                <a href={`tel:${practice.phone.tel}`} className="flex items-center justify-between rounded-xl bg-sage-50 px-4 py-3 font-semibold text-sage-800 hover:bg-sage-100">
                  Practice line <span>{practice.phone.display}</span>
                </a>
                <a href={`tel:${practice.reception.tel}`} className="flex items-center justify-between rounded-xl bg-sage-50 px-4 py-3 font-semibold text-sage-800 hover:bg-sage-100">
                  Reception <span>{practice.reception.display}</span>
                </a>
              </div>
            </div>
            <HoursCard />
            <p className="flex gap-2 px-2 text-sm text-charcoal-700/70">
              <Clock3 className="h-4 w-4 shrink-0" /> Appointment requests are reviewed during operating hours. Circumcision is by appointment only.
            </p>
          </Reveal>
        </div>
      </section>
    </>
  );
}
