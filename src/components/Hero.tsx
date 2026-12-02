"use client";
import Link from "next/link";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { CalendarCheck, MapPin, Footprints } from "lucide-react";
import PatternRing from "./PatternRing";
import WhatsAppIcon from "./WhatsAppIcon";
import { doctor, waLink } from "@/lib/site";

const ease = [0.22, 1, 0.36, 1] as const;

export default function Hero() {
  const reduce = useReducedMotion();
  const fade = (d: number) => ({
    initial: reduce ? false : { opacity: 0, y: 28 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.9, delay: d, ease },
  });

  return (
    <section className="relative overflow-hidden">
      <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(60rem_40rem_at_85%_20%,#e3ede6_0%,transparent_60%),radial-gradient(40rem_30rem_at_0%_100%,#ebf2d8_0%,transparent_60%)]" />
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 pb-20 pt-10 md:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:pb-28 lg:pt-16">
        <div>
          <motion.p {...fade(0)} className="inline-flex items-center gap-2 rounded-full bg-white/80 px-4 py-2 text-xs font-bold text-sage-700 ring-1 ring-sage-200 backdrop-blur">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-lime-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-lime-500" />
            </span>
            Osizweni branch now open · Walk-ins welcome
          </motion.p>
          <motion.h1 {...fade(0.08)} className="mt-6 font-display text-[2.7rem] leading-[1.02] text-charcoal-900 sm:text-6xl lg:text-[4.6rem]">
            Healthcare that feels like <em className="font-normal italic text-sage-600">home.</em>
          </motion.h1>
          <motion.p {...fade(0.16)} className="mt-6 max-w-xl text-lg leading-relaxed text-charcoal-700/90">
            Bijli Medical Centre is your trusted family practice in Osizweni and Madadeni, Newcastle — led by {doctor.name}, with
            care that is close to home, unhurried and respectful.
          </motion.p>
          <motion.div {...fade(0.24)} className="mt-9 flex flex-wrap gap-3">
            <Link href="/book" className="group inline-flex items-center gap-2 rounded-full bg-sage-700 px-7 py-4 font-bold text-white shadow-xl shadow-sage-700/25 transition hover:-translate-y-0.5 hover:bg-sage-800">
              <CalendarCheck className="h-5 w-5" /> Book now
            </Link>
            <a
              href={waLink("Hi Bijli Medical Centre, I would like to make an enquiry.")}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-white px-7 py-4 font-bold text-charcoal-900 ring-1 ring-sage-200 transition hover:-translate-y-0.5 hover:ring-sage-400"
            >
              <WhatsAppIcon className="h-5 w-5 text-[#25D366]" /> WhatsApp us
            </a>
          </motion.div>
          <motion.dl {...fade(0.32)} className="mt-12 grid max-w-lg grid-cols-3 gap-6 border-t border-sage-200 pt-6">
            {[
              ["7 days", "Open every day of the week"],
              ["2", "Branches in Newcastle"],
              ["12", "Services under one roof"],
            ].map(([k, v]) => (
              <div key={k}>
                <dt className="font-display text-3xl text-sage-700">{k}</dt>
                <dd className="mt-1 text-xs leading-snug text-charcoal-700/80">{v}</dd>
              </div>
            ))}
          </motion.dl>
        </div>

        <div className="relative mx-auto aspect-square w-full max-w-[32rem]">
          <motion.div
            className="absolute inset-0"
            initial={reduce ? false : { opacity: 0, scale: 0.9, rotate: -20 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 1.4, ease }}
          >
            <PatternRing className="h-full w-full animate-[spin_90s_linear_infinite]" count={40} thickness={0.1} />
          </motion.div>
          <div className="absolute inset-[11%] rounded-full bg-gradient-to-br from-white to-sage-50 shadow-[inset_0_0_60px_rgba(100,144,116,0.15)]" />
          <motion.div
            initial={reduce ? false : { opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.3, ease }}
            className="absolute inset-[24%] grid place-items-center"
          >
            <Image src="/images/bijli-emblem.png" alt="Bijli Medical Centre emblem" width={420} height={420} priority className="h-full w-full drop-shadow-2xl" />
          </motion.div>

          <motion.div
            initial={reduce ? false : { opacity: 0, x: -24 }}
            animate={{ opacity: 1, x: 0, y: reduce ? 0 : [0, -8, 0] }}
            transition={{ opacity: { delay: 0.8 }, x: { delay: 0.8 }, y: { duration: 6, repeat: Infinity, ease: "easeInOut" } }}
            className="absolute -left-2 bottom-[14%] flex items-center gap-3 rounded-2xl bg-white/95 p-3.5 pr-5 shadow-xl ring-1 ring-sage-100 backdrop-blur sm:-left-6"
          >
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-lime-200 text-sage-900"><Footprints className="h-5 w-5" /></span>
            <span className="text-sm leading-tight"><strong className="block text-charcoal-900">Walk-ins welcome</strong><span className="text-charcoal-700/70">No appointment needed</span></span>
          </motion.div>
          <motion.div
            initial={reduce ? false : { opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0, y: reduce ? 0 : [0, 8, 0] }}
            transition={{ opacity: { delay: 1 }, x: { delay: 1 }, y: { duration: 7, repeat: Infinity, ease: "easeInOut" } }}
            className="absolute -right-2 top-[12%] flex items-center gap-3 rounded-2xl bg-charcoal-900 p-3.5 pr-5 text-white shadow-xl sm:-right-4"
          >
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-sage-600"><MapPin className="h-5 w-5" /></span>
            <span className="text-sm leading-tight"><strong className="block">BP Osizweni Garage</strong><span className="text-white/70">Madadeni opening soon</span></span>
          </motion.div>
        </div>
      </div>
      <div className="tri-band opacity-80" />
    </section>
  );
}
