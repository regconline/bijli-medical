"use client";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import WhatsAppIcon from "./WhatsAppIcon";
import { practice, waLink } from "@/lib/site";

export default function WhatsAppFloat() {
  const [open, setOpen] = useState(false);
  const [show, setShow] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setShow(true), 900);
    return () => clearTimeout(t);
  }, []);

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-3 print:hidden">
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            transition={{ duration: 0.25 }}
            className="w-[19rem] overflow-hidden rounded-3xl bg-white shadow-2xl shadow-charcoal-900/20 ring-1 ring-sage-100"
            role="dialog"
            aria-label="Chat with Bijli Medical Centre on WhatsApp"
          >
            <div className="flex items-center justify-between bg-[#128C7E] px-5 py-4 text-white">
              <div>
                <p className="text-sm font-bold">Bijli Medical Centre</p>
                <p className="text-xs text-white/80">Usually replies during practice hours</p>
              </div>
              <button type="button" onClick={() => setOpen(false)} aria-label="Close chat" className="rounded-full p-1 hover:bg-white/15">
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="space-y-3 bg-[#ECE5DD] p-4">
              <p className="max-w-[90%] rounded-2xl rounded-tl-sm bg-white px-3.5 py-2.5 text-sm text-charcoal-800 shadow-sm">
                Sawubona! 👋 How can we help you today? Please don&apos;t share detailed medical information here.
              </p>
              <div className="grid gap-2">
                {[
                  ["Book an appointment", "Hi Bijli Medical Centre, I would like to book an appointment."],
                  ["Ask about a service", "Hi Bijli Medical Centre, I have a question about one of your services."],
                  ["Get directions", "Hi Bijli Medical Centre, please send me directions to your practice."],
                ].map(([label, msg]) => (
                  <a
                    key={label}
                    href={waLink(msg)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-xl bg-white/90 px-3.5 py-2 text-sm font-semibold text-[#128C7E] transition hover:bg-white"
                  >
                    {label} →
                  </a>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      <AnimatePresence>
        {show && (
          <motion.button
            type="button"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            whileHover={{ scale: 1.06 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setOpen((v) => !v)}
            aria-label={`Chat on WhatsApp: ${practice.whatsapp.display}`}
            aria-expanded={open}
            className="relative grid h-14 w-14 place-items-center rounded-full bg-[#25D366] text-white shadow-xl shadow-[#25D366]/40"
          >
            <span className="absolute inset-0 animate-ping rounded-full bg-[#25D366] opacity-20" />
            <WhatsAppIcon className="relative h-7 w-7" />
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}
