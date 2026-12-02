import type { Metadata, Viewport } from "next";
import "@fontsource-variable/fraunces";
import "@fontsource-variable/manrope";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import { SITE_URL, branches, doctor, hours, practice } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Bijli Medical Centre | Family Doctor in Osizweni & Madadeni, Newcastle",
    template: "%s | Bijli Medical Centre",
  },
  description: practice.description,
  keywords: [
    "doctor Osizweni", "GP Newcastle KZN", "Madadeni doctor", "Bijli Medical Centre", "Dr Bijli",
    "medical centre Newcastle", "PDP medical Newcastle", "IV drips Newcastle", "circumcision Newcastle",
  ],
  openGraph: {
    type: "website",
    locale: "en_ZA",
    siteName: practice.name,
    title: "Bijli Medical Centre — Osizweni & Madadeni, Newcastle",
    description: practice.description,
    images: [{ url: "/images/og.png", width: 1200, height: 630, alt: "Bijli Medical Centre" }],
  },
  twitter: { card: "summary_large_image" },
  alternates: { canonical: "/" },
};

export const viewport: Viewport = { themeColor: "#3f5d4a" };

const dayMap: Record<number, string> = { 0: "Sunday", 1: "Monday", 2: "Tuesday", 3: "Wednesday", 4: "Thursday", 5: "Friday", 6: "Saturday" };

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "MedicalOrganization",
      "@id": `${SITE_URL}/#org`,
      name: practice.name,
      url: SITE_URL,
      logo: `${SITE_URL}/images/bijli-logo.png`,
      email: practice.email,
      telephone: practice.phone.tel,
    },
    ...branches.map((b) => ({
      "@type": "MedicalClinic",
      "@id": `${SITE_URL}/contact#${b.id}`,
      name: `${practice.name} – ${b.name}`,
      parentOrganization: { "@id": `${SITE_URL}/#org` },
      image: `${SITE_URL}/images/bijli-logo.png`,
      url: `${SITE_URL}/contact#${b.id}`,
      telephone: practice.phone.tel,
      email: practice.email,
      medicalSpecialty: "PrimaryCare",
      address: {
        "@type": "PostalAddress",
        streetAddress: b.addressLines.slice(0, 2).join(", "),
        addressLocality: b.id === "osizweni" ? "Osizweni" : "Madadeni",
        addressRegion: "KwaZulu-Natal",
        postalCode: b.id === "madadeni" ? "2940" : undefined,
        addressCountry: "ZA",
      },
      openingHoursSpecification: hours.map((h) => ({
        "@type": "OpeningHoursSpecification",
        dayOfWeek: h.days.map((d) => dayMap[d]),
        opens: h.open,
        closes: h.close,
      })),
      employee: { "@type": "Physician", name: doctor.name },
    })),
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-ZA">
      <body className="min-h-screen">
        <a href="#main" className="sr-only z-[60] rounded-full bg-sage-800 px-4 py-2 text-white focus:not-sr-only focus:fixed focus:left-4 focus:top-4">
          Skip to content
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <WhatsAppFloat />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </body>
    </html>
  );
}
