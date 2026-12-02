import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import { type Service, statusLabel } from "@/lib/services";
import { waLink } from "@/lib/site";
import ServiceIcon from "./Icon";

export default function ServiceCard({ s, detailed = false }: { s: Service; detailed?: boolean }) {
  const soon = s.status === "coming-soon";
  return (
    <article
      id={detailed ? s.slug : undefined}
      className={`group relative flex h-full scroll-mt-28 flex-col overflow-hidden rounded-[1.75rem] p-7 transition-all duration-500 ${
        soon
          ? "border border-dashed border-sage-300 bg-paper"
          : "bg-white ring-1 ring-sage-100 shadow-[0_20px_50px_-36px_rgba(28,34,48,0.5)] hover:-translate-y-1.5 hover:shadow-[0_30px_60px_-30px_rgba(63,93,74,0.45)]"
      }`}
    >
      <span
        aria-hidden
        className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-lime-100 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
      />
      <div className="relative flex items-start justify-between gap-3">
        <span
          className={`grid h-14 w-14 place-items-center rounded-2xl transition-transform duration-500 group-hover:-rotate-6 ${
            soon ? "bg-sage-100 text-sage-500" : "bg-sage-700 text-lime-200"
          }`}
        >
          <ServiceIcon name={s.icon} className="h-6 w-6" strokeWidth={1.75} />
        </span>
        <span
          className={`rounded-full px-3 py-1 text-[0.7rem] font-bold uppercase tracking-wider ${
            s.status === "available"
              ? "bg-sage-50 text-sage-700"
              : s.status === "coming-soon"
                ? "bg-lime-200 text-sage-900"
                : "bg-charcoal-800 text-white"
          }`}
        >
          {statusLabel[s.status]}
        </span>
      </div>
      <h3 className="relative mt-6 font-display text-[1.4rem] leading-snug text-charcoal-900">{s.title}</h3>
      <p className="relative mt-3 text-[0.95rem] leading-relaxed text-charcoal-700/85">{detailed ? s.description : s.short}</p>
      {detailed && s.points && (
        <ul className="relative mt-4 space-y-1.5 text-sm text-charcoal-700">
          {s.points.map((p) => (
            <li key={p} className="flex items-center gap-2">
              <Check className="h-4 w-4 text-lime-500" /> {p}
            </li>
          ))}
        </ul>
      )}
      <div className="relative mt-auto pt-6">
        {soon ? (
          <a
            href={waLink(`Hi Bijli Medical Centre, please let me know when the ${s.title} service opens.`)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm font-bold text-sage-700 hover:text-sage-900"
          >
            Notify me when it opens <ArrowUpRight className="h-4 w-4" />
          </a>
        ) : (
          <Link
            href={`/book?service=${s.slug}`}
            className="inline-flex items-center gap-1.5 text-sm font-bold text-sage-700 hover:text-sage-900"
          >
            {s.status === "by-appointment" ? "Book an appointment" : "Enquire or book"}
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </Link>
        )}
      </div>
    </article>
  );
}
