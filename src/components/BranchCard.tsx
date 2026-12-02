import { MapPin, Navigation, Phone, Mail } from "lucide-react";
import { type Branch, directionsUrl, mapEmbedUrl, practice, waLink } from "@/lib/site";
import WhatsAppIcon from "./WhatsAppIcon";

export default function BranchCard({ branch, showMap = true }: { branch: Branch; showMap?: boolean }) {
  return (
    <article
      id={branch.id}
      className="group flex scroll-mt-28 flex-col overflow-hidden rounded-[2rem] bg-white ring-1 ring-sage-100 shadow-[0_24px_60px_-36px_rgba(28,34,48,0.45)]"
    >
      {showMap && (
        <div className="relative aspect-[16/10] w-full overflow-hidden bg-sage-100">
          <iframe
            title={`Map of ${practice.name} ${branch.name}`}
            src={mapEmbedUrl(branch.mapQuery)}
            className="absolute inset-0 h-full w-full grayscale-[35%] transition duration-700 group-hover:grayscale-0"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      )}
      <div className="flex flex-1 flex-col p-7">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="eyebrow text-sage-600">Branch</p>
            <h3 className="mt-1 font-display text-2xl text-charcoal-900">{branch.name}</h3>
          </div>
          {branch.status ? (
            <span className="rounded-full bg-lime-100 px-3 py-1 text-xs font-bold text-lime-600">{branch.status}</span>
          ) : (
            <span className="rounded-full bg-sage-100 px-3 py-1 text-xs font-bold text-sage-700">Now open</span>
          )}
        </div>
        <address className="mt-4 flex gap-3 not-italic text-charcoal-700">
          <MapPin className="mt-1 h-4 w-4 shrink-0 text-sage-600" />
          <span>
            {branch.addressLines.map((l) => (
              <span key={l} className="block">{l}</span>
            ))}
          </span>
        </address>
        <div className="mt-4 space-y-1.5 text-sm text-charcoal-700">
          <a href={`tel:${practice.phone.tel}`} className="flex items-center gap-3 hover:text-sage-700">
            <Phone className="h-4 w-4 text-sage-600" /> {practice.phone.display}
          </a>
          <a href={`tel:${practice.reception.tel}`} className="flex items-center gap-3 hover:text-sage-700">
            <Phone className="h-4 w-4 text-sage-600" /> Reception: {practice.reception.display}
          </a>
          <a href={`mailto:${practice.email}`} className="flex items-center gap-3 break-all hover:text-sage-700">
            <Mail className="h-4 w-4 text-sage-600" /> {practice.email}
          </a>
        </div>
        <div className="mt-auto flex flex-wrap gap-2 pt-6">
          <a
            href={directionsUrl(branch.mapQuery)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-sage-700 px-4 py-2.5 text-sm font-bold text-white transition hover:bg-sage-800"
          >
            <Navigation className="h-4 w-4" /> Get directions
          </a>
          <a
            href={`tel:${practice.phone.tel}`}
            className="inline-flex items-center gap-2 rounded-full border border-sage-200 px-4 py-2.5 text-sm font-bold text-sage-800 hover:bg-sage-50"
          >
            <Phone className="h-4 w-4" /> Call
          </a>
          <a
            href={waLink(`Hi Bijli Medical Centre, I have an enquiry about the ${branch.name}.`)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-sage-200 px-4 py-2.5 text-sm font-bold text-sage-800 hover:bg-sage-50"
          >
            <WhatsAppIcon className="h-4 w-4" /> WhatsApp
          </a>
        </div>
      </div>
    </article>
  );
}
