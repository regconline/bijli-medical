"use client";
import { useMemo, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, Loader2, Mail, Send, ShieldCheck } from "lucide-react";
import { bookableServices, services } from "@/lib/services";
import { branches, hours, practice, waLink } from "@/lib/site";
import WhatsAppIcon from "./WhatsAppIcon";

type Mode = "booking" | "contact";

type Values = {
  firstName: string;
  surname: string;
  phone: string;
  email: string;
  branch: string;
  date: string;
  time: string;
  service: string;
  message: string;
  consent: boolean;
  company: string; // honeypot
};

const empty: Values = {
  firstName: "", surname: "", phone: "", email: "", branch: "osizweni", date: "", time: "",
  service: "", message: "", consent: false, company: "",
};

function todayISO() {
  const d = new Date();
  d.setMinutes(d.getMinutes() - d.getTimezoneOffset());
  return d.toISOString().slice(0, 10);
}

function slotsFor(date: string) {
  if (!date) return [] as string[];
  const day = new Date(date + "T12:00:00").getDay();
  const row = hours.find((h) => h.days.includes(day));
  if (!row) return [];
  const [oh, om] = row.open.split(":").map(Number);
  const [ch, cm] = row.close.split(":").map(Number);
  const out: string[] = [];
  for (let m = oh * 60 + om; m <= ch * 60 + cm - 30; m += 30) {
    out.push(`${String(Math.floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`);
  }
  return out;
}

export function buildMessage(mode: Mode, v: Values) {
  const branch = branches.find((b) => b.id === v.branch)?.name ?? "Any branch";
  const service = services.find((s) => s.slug === v.service)?.title ?? "General consultation";
  const lines =
    mode === "booking"
      ? [
          "*Appointment request – Bijli Medical Centre website*",
          `Name: ${v.firstName} ${v.surname}`,
          `Contact number: ${v.phone}`,
          v.email && `Email: ${v.email}`,
          `Preferred branch: ${branch}`,
          `Preferred date: ${v.date}`,
          `Preferred time: ${v.time}`,
          `Service: ${service}`,
          v.message && `Message: ${v.message}`,
        ]
      : [
          "*Website enquiry – Bijli Medical Centre*",
          `Name: ${v.firstName} ${v.surname}`,
          `Contact number: ${v.phone}`,
          v.email && `Email: ${v.email}`,
          `Branch: ${branch}`,
          `Message: ${v.message}`,
        ];
  return lines.filter(Boolean).join("\n");
}

export default function EnquiryForm({ mode, defaultService = "" }: { mode: Mode; defaultService?: string }) {
  const [v, setV] = useState<Values>({ ...empty, service: bookableServices.some((s) => s.slug === defaultService) ? defaultService : "" });
  const [errors, setErrors] = useState<Partial<Record<keyof Values, string>>>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "handoff">("idle");
  const slots = useMemo(() => slotsFor(v.date), [v.date]);

  const set = <K extends keyof Values>(k: K, val: Values[K]) => {
    setV((p) => ({ ...p, [k]: val, ...(k === "date" ? { time: "" } : {}) }));
    setErrors((e) => ({ ...e, [k]: undefined }));
  };

  const validate = () => {
    const e: Partial<Record<keyof Values, string>> = {};
    if (v.firstName.trim().length < 2) e.firstName = "Please enter your name.";
    if (v.surname.trim().length < 2) e.surname = "Please enter your surname.";
    const digits = v.phone.replace(/\D/g, "");
    if (!/^(0\d{9}|27\d{9})$/.test(digits)) e.phone = "Enter a valid South African number, e.g. 071 234 5678.";
    if (v.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email)) e.email = "Please enter a valid email address.";
    if (mode === "booking") {
      if (!v.date) e.date = "Choose a preferred date.";
      else if (v.date < todayISO()) e.date = "Please choose a date from today onwards.";
      if (!v.time) e.time = "Choose a preferred time.";
      if (!v.service) e.service = "Select the service you need.";
    } else if (v.message.trim().length < 5) e.message = "Please tell us how we can help.";
    if (!v.consent) e.consent = "Please accept the privacy notice so we can respond to you.";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const submit = async (ev: React.FormEvent) => {
    ev.preventDefault();
    if (!validate()) {
      requestAnimationFrame(() => document.querySelector<HTMLElement>("[aria-invalid='true']")?.focus());
      return;
    }
    setStatus("sending");
    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ mode, ...v }),
      });
      const data = (await res.json().catch(() => ({}))) as { delivered?: boolean };
      setStatus(res.ok && data.delivered ? "sent" : "handoff");
    } catch {
      setStatus("handoff");
    }
  };

  const message = buildMessage(mode, v);
  const mailto = `mailto:${practice.email}?subject=${encodeURIComponent(
    mode === "booking" ? `Appointment request – ${v.firstName} ${v.surname}` : `Website enquiry – ${v.firstName} ${v.surname}`
  )}&body=${encodeURIComponent(message.replace(/\*/g, ""))}`;

  const field = "mt-1.5 w-full rounded-xl border bg-white px-4 py-3 text-[0.95rem] text-charcoal-900 outline-none transition placeholder:text-charcoal-700/40 focus:border-sage-500 focus:ring-4 focus:ring-sage-100";
  const cls = (k: keyof Values) => `${field} ${errors[k] ? "border-red-400" : "border-sage-200"}`;
  const Err = ({ k }: { k: keyof Values }) =>
    errors[k] ? <p id={`${k}-err`} className="mt-1 text-xs font-medium text-red-600">{errors[k]}</p> : null;
  const aria = (k: keyof Values) => ({ "aria-invalid": !!errors[k], "aria-describedby": errors[k] ? `${k}-err` : undefined });

  if (status === "sent" || status === "handoff") {
    return (
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="rounded-[2rem] bg-white p-8 text-center ring-1 ring-sage-100 md:p-12"
        role="status"
      >
        <CheckCircle2 className="mx-auto h-14 w-14 text-lime-500" />
        {status === "sent" ? (
          <>
            <h3 className="mt-4 font-display text-3xl text-charcoal-900">Request received</h3>
            <p className="mx-auto mt-3 max-w-md text-charcoal-700">
              Thank you, {v.firstName}. {mode === "booking" ? "Your appointment is not yet confirmed — " : ""}our team will contact you on{" "}
              <strong>{v.phone}</strong> {mode === "booking" ? "to confirm a date and time." : "as soon as possible."}
            </p>
          </>
        ) : (
          <>
            <h3 className="mt-4 font-display text-3xl text-charcoal-900">One last step</h3>
            <p className="mx-auto mt-3 max-w-md text-charcoal-700">
              Your details are ready. Tap below to send your {mode === "booking" ? "appointment request" : "enquiry"} to our team on
              WhatsApp or by email. {mode === "booking" && "Appointments are only confirmed once our team replies."}
            </p>
          </>
        )}
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <a href={waLink(message)} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-6 py-3 font-bold text-charcoal-900 hover:brightness-105">
            <WhatsAppIcon /> {status === "sent" ? "Also send on WhatsApp" : "Send on WhatsApp"}
          </a>
          {status === "handoff" && (
            <a href={mailto} className="inline-flex items-center gap-2 rounded-full bg-sage-700 px-6 py-3 font-bold text-white hover:bg-sage-800">
              <Mail className="h-5 w-5" /> Send by email
            </a>
          )}
          <button type="button" onClick={() => { setV({ ...empty }); setStatus("idle"); }} className="rounded-full border border-sage-200 px-6 py-3 font-bold text-sage-800 hover:bg-sage-50">
            New request
          </button>
        </div>
        <p className="mt-6 text-sm text-charcoal-700/70">
          Prefer to talk? Call <a className="font-semibold text-sage-700 underline" href={`tel:${practice.phone.tel}`}>{practice.phone.display}</a> or reception on{" "}
          <a className="font-semibold text-sage-700 underline" href={`tel:${practice.reception.tel}`}>{practice.reception.display}</a>.
        </p>
      </motion.div>
    );
  }

  return (
    <form onSubmit={submit} noValidate className="rounded-[2rem] bg-white p-6 ring-1 ring-sage-100 shadow-[0_30px_70px_-45px_rgba(28,34,48,0.5)] md:p-10">
      {mode === "booking" && (
        <div className="mb-8 flex gap-3 rounded-2xl bg-lime-50 p-4 text-sm text-sage-900 ring-1 ring-lime-200">
          <CalendarNote />
          <p>
            <strong>This is an appointment request.</strong> Your booking is only confirmed once our team contacts you. For emergencies, go to your nearest hospital emergency unit.
          </p>
        </div>
      )}
      <div className="grid gap-5 md:grid-cols-2">
        <label className="block text-sm font-semibold text-charcoal-800">
          Name *
          <input className={cls("firstName")} value={v.firstName} onChange={(e) => set("firstName", e.target.value)} autoComplete="given-name" {...aria("firstName")} />
          <Err k="firstName" />
        </label>
        <label className="block text-sm font-semibold text-charcoal-800">
          Surname *
          <input className={cls("surname")} value={v.surname} onChange={(e) => set("surname", e.target.value)} autoComplete="family-name" {...aria("surname")} />
          <Err k="surname" />
        </label>
        <label className="block text-sm font-semibold text-charcoal-800">
          Contact number *
          <input className={cls("phone")} value={v.phone} onChange={(e) => set("phone", e.target.value)} type="tel" inputMode="tel" autoComplete="tel" placeholder="071 234 5678" {...aria("phone")} />
          <Err k="phone" />
        </label>
        <label className="block text-sm font-semibold text-charcoal-800">
          Email address <span className="font-normal text-charcoal-700/60">(optional)</span>
          <input className={cls("email")} value={v.email} onChange={(e) => set("email", e.target.value)} type="email" autoComplete="email" placeholder="you@example.com" {...aria("email")} />
          <Err k="email" />
        </label>

        <fieldset className="md:col-span-2">
          <legend className="text-sm font-semibold text-charcoal-800">Preferred branch *</legend>
          <div className="mt-2 grid gap-3 sm:grid-cols-2">
            {branches.map((b) => (
              <label
                key={b.id}
                className={`flex cursor-pointer items-center justify-between rounded-xl border px-4 py-3 text-sm transition ${
                  v.branch === b.id ? "border-sage-600 bg-sage-50 ring-4 ring-sage-100" : "border-sage-200 hover:border-sage-400"
                }`}
              >
                <span className="flex items-center gap-3">
                  <input type="radio" name="branch" value={b.id} checked={v.branch === b.id} onChange={() => set("branch", b.id)} className="accent-sage-700" />
                  <span className="font-semibold">{b.name.replace(" Branch", "")}</span>
                </span>
                {b.status && <span className="text-xs font-semibold text-lime-600">{b.status}</span>}
              </label>
            ))}
          </div>
        </fieldset>

        {mode === "booking" && (
          <>
            <label className="block text-sm font-semibold text-charcoal-800">
              Preferred date *
              <input className={cls("date")} type="date" min={todayISO()} value={v.date} onChange={(e) => set("date", e.target.value)} {...aria("date")} />
              <Err k="date" />
            </label>
            <label className="block text-sm font-semibold text-charcoal-800">
              Preferred time *
              <select className={cls("time")} value={v.time} onChange={(e) => set("time", e.target.value)} disabled={!v.date} {...aria("time")}>
                <option value="">{v.date ? "Select a time" : "Choose a date first"}</option>
                {slots.map((t) => (
                  <option key={t} value={t}>{t}</option>
                ))}
              </select>
              <Err k="time" />
            </label>
            <label className="block text-sm font-semibold text-charcoal-800 md:col-span-2">
              Service required *
              <select className={cls("service")} value={v.service} onChange={(e) => set("service", e.target.value)} {...aria("service")}>
                <option value="">Select a service</option>
                <option value="general">General consultation</option>
                {bookableServices.map((s) => (
                  <option key={s.slug} value={s.slug}>{s.title}{s.status === "by-appointment" ? " (by appointment)" : ""}</option>
                ))}
              </select>
              <Err k="service" />
            </label>
          </>
        )}

        <label className="block text-sm font-semibold text-charcoal-800 md:col-span-2">
          {mode === "booking" ? "Additional message" : "Your message *"}{" "}
          {mode === "booking" && <span className="font-normal text-charcoal-700/60">(optional)</span>}
          <textarea
            className={`${cls("message")} min-h-32 resize-y`}
            value={v.message}
            onChange={(e) => set("message", e.target.value)}
            maxLength={600}
            placeholder={mode === "booking" ? "Anything that helps us prepare — please don't include detailed medical history." : "How can we help?"}
            {...aria("message")}
          />
          <span className="mt-1 flex justify-between text-xs font-normal text-charcoal-700/60">
            <span>Please avoid sharing detailed medical information online.</span>
            <span>{v.message.length}/600</span>
          </span>
          <Err k="message" />
        </label>

        {/* Honeypot */}
        <input type="text" name="company" tabIndex={-1} autoComplete="off" value={v.company} onChange={(e) => set("company", e.target.value)} className="hidden" aria-hidden="true" />

        <div className="md:col-span-2">
          <label className="flex items-start gap-3 text-sm text-charcoal-700">
            <input type="checkbox" checked={v.consent} onChange={(e) => set("consent", e.target.checked)} className="mt-1 h-4 w-4 accent-sage-700" {...aria("consent")} />
            <span>
              I consent to Bijli Medical Centre using these details only to respond to my {mode === "booking" ? "appointment request" : "enquiry"}, as described in the{" "}
              <Link href="/privacy" className="font-semibold text-sage-700 underline">privacy notice</Link>.
            </span>
          </label>
          <Err k="consent" />
        </div>
      </div>

      <div className="mt-8 flex flex-col-reverse items-start justify-between gap-4 sm:flex-row sm:items-center">
        <p className="flex items-center gap-2 text-xs text-charcoal-700/70">
          <ShieldCheck className="h-4 w-4 text-sage-600" /> POPIA-conscious: we only ask for what we need.
        </p>
        <button
          type="submit"
          disabled={status === "sending"}
          className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-sage-700 px-8 py-4 font-bold text-white shadow-lg shadow-sage-700/25 transition hover:-translate-y-0.5 hover:bg-sage-800 disabled:translate-y-0 disabled:opacity-70 sm:w-auto"
        >
          <AnimatePresence mode="wait" initial={false}>
            {status === "sending" ? (
              <motion.span key="s" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex items-center gap-2">
                <Loader2 className="h-5 w-5 animate-spin" /> Sending…
              </motion.span>
            ) : (
              <motion.span key="i" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex items-center gap-2">
                <Send className="h-5 w-5" /> {mode === "booking" ? "Request appointment" : "Send enquiry"}
              </motion.span>
            )}
          </AnimatePresence>
        </button>
      </div>
    </form>
  );
}

function CalendarNote() {
  return (
    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-lime-200 text-sage-900">
      <ShieldCheck className="h-5 w-5" />
    </span>
  );
}
