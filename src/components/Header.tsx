"use client";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, Phone, CalendarCheck } from "lucide-react";
import { nav, practice } from "@/lib/site";

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-500 ${
        scrolled ? "bg-cream/85 shadow-[0_8px_30px_-12px_rgba(28,34,48,0.18)] backdrop-blur-xl" : "bg-cream/0"
      }`}
    >
      <div className="hidden border-b border-sage-100 bg-sage-800 text-sage-50 md:block">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-2 text-xs">
          <p className="tracking-wide">Walk-ins welcome · Osizweni &amp; Madadeni, Newcastle</p>
          <div className="flex items-center gap-5">
            <a href={`tel:${practice.reception.tel}`} className="hover:text-lime-300">
              Reception: {practice.reception.display}
            </a>
            <a href={`mailto:${practice.email}`} className="hover:text-lime-300">
              {practice.email}
            </a>
          </div>
        </div>
      </div>
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-3 md:px-6">
        <Link href="/" className="group flex items-center gap-3" aria-label="Bijli Medical Centre — home">
          <Image
            src="/images/bijli-emblem.png"
            alt=""
            width={52}
            height={52}
            priority
            className="h-11 w-11 transition-transform duration-700 group-hover:rotate-[30deg] md:h-[52px] md:w-[52px]"
          />
          <span className="leading-none">
            <span className="block text-[1.35rem] font-extrabold tracking-[0.22em] text-charcoal-700">BIJLI</span>
            <span className="block text-[0.62rem] font-semibold tracking-[0.32em] text-sage-600">MEDICAL CENTRE</span>
          </span>
        </Link>

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={`relative rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
                    isActive(item.href) ? "text-sage-800" : "text-charcoal-700/80 hover:text-sage-700"
                  }`}
                >
                  {isActive(item.href) && (
                    <motion.span
                      layoutId="nav-pill"
                      className="absolute inset-0 -z-10 rounded-full bg-sage-100"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    />
                  )}
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={`tel:${practice.phone.tel}`}
            className="hidden items-center gap-2 rounded-full border border-sage-200 px-4 py-2.5 text-sm font-semibold text-sage-800 transition hover:border-sage-400 hover:bg-white md:inline-flex"
          >
            <Phone className="h-4 w-4" /> {practice.phone.display}
          </a>
          <Link
            href="/book"
            className="inline-flex items-center gap-2 rounded-full bg-sage-700 px-4 py-2.5 text-sm font-bold text-white shadow-lg shadow-sage-700/20 transition hover:-translate-y-0.5 hover:bg-sage-800 md:px-5"
          >
            <CalendarCheck className="h-4 w-4" /> Book Now
          </Link>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className="grid h-11 w-11 place-items-center rounded-full border border-sage-200 text-charcoal-800 lg:hidden"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-sage-100 bg-cream lg:hidden"
          >
            <nav aria-label="Mobile" className="px-5 pb-6 pt-2">
              <ul className="divide-y divide-sage-100">
                {nav.map((item, i) => (
                  <motion.li
                    key={item.href}
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.04 * i }}
                  >
                    <Link
                      href={item.href}
                      className={`flex items-center justify-between py-4 text-lg font-semibold ${
                        isActive(item.href) ? "text-sage-700" : "text-charcoal-800"
                      }`}
                    >
                      {item.label}
                      <span className="h-1.5 w-1.5 rounded-full bg-lime-400" />
                    </Link>
                  </motion.li>
                ))}
              </ul>
              <div className="mt-4 grid grid-cols-2 gap-3">
                <a href={`tel:${practice.phone.tel}`} className="rounded-2xl bg-sage-100 px-4 py-3 text-center text-sm font-bold text-sage-800">
                  Call us
                </a>
                <a href={`tel:${practice.reception.tel}`} className="rounded-2xl bg-sage-100 px-4 py-3 text-center text-sm font-bold text-sage-800">
                  Reception
                </a>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
