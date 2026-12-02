import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import { practice } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How Bijli Medical Centre handles personal information submitted through this website, in line with POPIA.",
  alternates: { canonical: "/privacy" },
};

const sections: [string, string[]][] = [
  ["Who we are", [`${practice.name} ("we", "us") is the responsible party for personal information collected through this website. Contact: ${practice.email}, ${practice.phone.display}.`]],
  ["What we collect", ["When you send an appointment request or enquiry we collect only what we need to respond: your name and surname, contact number, optional email address, preferred branch, preferred date and time, the service you're interested in, and any message you choose to add.", "We ask you not to submit detailed medical information through the website. Your clinical information is discussed and recorded during your consultation."]],
  ["Why we collect it", ["To respond to your enquiry, arrange and confirm appointments, and contact you about your request. We do not use it for marketing without your separate consent, and we never sell it."]],
  ["How it is handled", ["This website does not store enquiries in a database. Your request is delivered to the practice by email and/or WhatsApp, depending on the option used. WhatsApp and email providers process messages under their own privacy terms.", "Access is limited to practice staff who need it to respond to you. Information is kept only as long as necessary for the purpose it was collected for, or as required by law."]],
  ["Cookies & third parties", ["We do not use advertising or tracking cookies. Embedded Google Maps may set cookies under Google's privacy policy when you interact with them."]],
  ["Your rights under POPIA", ["You may request access to, correction of, or deletion of your personal information, and you may object to its processing. Contact us using the details above.", "If you are not satisfied with how we handle your information, you may lodge a complaint with the Information Regulator of South Africa (inforeg.org.za)."]],
  ["Medical disclaimer", ["Information on this website is general and educational. It does not replace professional medical advice. In an emergency, go to your nearest hospital emergency unit or call 10177."]],
];

export default function PrivacyPage() {
  return (
    <>
      <PageHero eyebrow="Privacy" title="Privacy Policy & Notice" intro="Your privacy matters. This notice explains how we handle information you share with us through this website, in line with the Protection of Personal Information Act (POPIA)." />
      <section className="mx-auto max-w-3xl px-5 py-20 md:px-6">
        <div className="space-y-10">
          {sections.map(([h, ps]) => (
            <div key={h}>
              <h2 className="font-display text-2xl text-charcoal-900">{h}</h2>
              {ps.map((p) => (
                <p key={p} className="mt-3 leading-relaxed text-charcoal-700">{p}</p>
              ))}
            </div>
          ))}
          <p className="text-sm text-charcoal-700/60">Last updated: December 2026</p>
        </div>
      </section>
    </>
  );
}
