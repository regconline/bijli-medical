import Image from "next/image";
import { doctor } from "@/lib/site";
import PatternRing from "./PatternRing";

export default function DoctorPortrait({ className = "" }: { className?: string }) {
  return (
    <div className={`relative aspect-[4/5] overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-sage-600 to-sage-900 ${className}`}>
      <PatternRing className="absolute -bottom-24 -right-24 h-80 w-80 opacity-40" />
      {doctor.photo ? (
        <Image src={doctor.photo} alt={`Portrait of ${doctor.name}`} fill sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover" />
      ) : (
        <div className="absolute inset-0 grid place-items-center">
          <div className="text-center text-white">
            <div className="mx-auto grid h-40 w-40 place-items-center rounded-full bg-white/10 ring-1 ring-white/25 backdrop-blur">
              <Image src="/images/bijli-emblem.png" alt="" width={120} height={120} className="h-28 w-28" />
            </div>
            <p className="mt-6 font-display text-3xl">{doctor.name}</p>
            <p className="mt-1 text-sm tracking-widest text-lime-200">GENERAL PRACTITIONER</p>
          </div>
        </div>
      )}
      <div className="absolute bottom-5 left-5 rounded-2xl bg-white/95 px-4 py-3 text-sm shadow-lg">
        <p className="text-xs font-semibold uppercase tracking-wider text-sage-600">Practice registration</p>
        <p className="font-display text-xl text-charcoal-900">PR {doctor.prNumber}</p>
      </div>
    </div>
  );
}
