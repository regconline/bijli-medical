"use client";
import { useEffect, useState } from "react";
import { Clock } from "lucide-react";
import { hours } from "@/lib/site";

function saNow() {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Africa/Johannesburg", weekday: "short", hour: "2-digit", minute: "2-digit", hour12: false,
  }).formatToParts(new Date());
  const wd = parts.find((p) => p.type === "weekday")?.value ?? "Mon";
  const h = parts.find((p) => p.type === "hour")?.value ?? "00";
  const m = parts.find((p) => p.type === "minute")?.value ?? "00";
  const day = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(wd);
  return { day, time: `${h}:${m}` };
}

export default function HoursCard({ dark = false }: { dark?: boolean }) {
  const [state, setState] = useState<{ day: number; open: boolean } | null>(null);
  useEffect(() => {
    const tick = () => {
      const { day, time } = saNow();
      const row = hours.find((h) => h.days.includes(day));
      setState({ day, open: !!row && time >= row.open && time < row.close });
    };
    tick();
    const id = setInterval(tick, 60_000);
    return () => clearInterval(id);
  }, []);

  return (
    <div className={`rounded-[2rem] p-7 ${dark ? "bg-sage-800 text-white" : "bg-white ring-1 ring-sage-100 shadow-[0_20px_50px_-30px_rgba(28,34,48,0.35)]"}`}>
      <div className="flex items-center justify-between gap-3">
        <h3 className="flex items-center gap-2 font-display text-2xl">
          <Clock className={`h-5 w-5 ${dark ? "text-lime-300" : "text-sage-600"}`} /> Operating hours
        </h3>
        {state && (
          <span
            className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold ${
              state.open ? "bg-lime-200 text-sage-900" : dark ? "bg-white/10 text-white/80" : "bg-sage-50 text-charcoal-700"
            }`}
          >
            <span className={`h-2 w-2 rounded-full ${state.open ? "animate-pulse bg-lime-600" : "bg-charcoal-700/40"}`} />
            {state.open ? "Open now" : "Closed now"}
          </span>
        )}
      </div>
      <ul className="mt-6 space-y-1">
        {hours.map((h) => {
          const today = state && h.days.includes(state.day);
          return (
            <li
              key={h.day}
              className={`flex items-center justify-between rounded-xl px-3 py-3 text-sm ${
                today ? (dark ? "bg-white/10" : "bg-sage-50") : ""
              }`}
            >
              <span className="font-semibold">{h.day}{today ? <span className={`ml-2 text-xs ${dark ? "text-lime-300" : "text-sage-600"}`}>Today</span> : null}</span>
              <span className={`tabular-nums ${dark ? "text-white/85" : "text-charcoal-700"}`}>{h.time}</span>
            </li>
          );
        })}
      </ul>
      <p className={`mt-4 text-xs ${dark ? "text-white/60" : "text-charcoal-700/70"}`}>Public holiday hours may differ — please call ahead.</p>
    </div>
  );
}
