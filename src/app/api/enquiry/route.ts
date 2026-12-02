import { NextResponse } from "next/server";
import { branches } from "@/lib/site";
import { services } from "@/lib/services";

// Stateless enquiry relay. Nothing is stored — no database.
// If RESEND_API_KEY is configured the enquiry is emailed to the practice;
// otherwise the client falls back to a WhatsApp / email hand-off.

const clean = (s: unknown, max = 600) =>
  String(s ?? "").replace(/[<>]/g, "").trim().slice(0, max);

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request" }, { status: 400 });
  }

  if (body.company) return NextResponse.json({ ok: true, delivered: true }); // honeypot

  const mode = body.mode === "contact" ? "contact" : "booking";
  const d = {
    name: `${clean(body.firstName, 60)} ${clean(body.surname, 60)}`.trim(),
    phone: clean(body.phone, 20),
    email: clean(body.email, 120),
    branch: branches.find((b) => b.id === body.branch)?.name ?? "Not specified",
    date: clean(body.date, 10),
    time: clean(body.time, 5),
    service: services.find((s) => s.slug === body.service)?.title ?? "General consultation",
    message: clean(body.message),
  };

  if (d.name.length < 3 || d.phone.replace(/\D/g, "").length < 10 || body.consent !== true) {
    return NextResponse.json({ ok: false, error: "Missing required fields" }, { status: 422 });
  }

  const key = process.env.RESEND_API_KEY;
  if (!key) return NextResponse.json({ ok: true, delivered: false });

  const rows: [string, string][] = [
    ["Name", d.name],
    ["Contact number", d.phone],
    ["Email", d.email || "—"],
    ["Preferred branch", d.branch],
    ...(mode === "booking"
      ? ([["Preferred date", d.date], ["Preferred time", d.time], ["Service", d.service]] as [string, string][])
      : []),
    ["Message", d.message || "—"],
  ];
  const html = `<h2 style="font-family:sans-serif;color:#3f5d4a">${
    mode === "booking" ? "New appointment request" : "New website enquiry"
  }</h2><table style="font-family:sans-serif;font-size:14px;border-collapse:collapse">${rows
    .map(([k, v]) => `<tr><td style="padding:6px 12px;color:#666">${k}</td><td style="padding:6px 12px"><b>${v}</b></td></tr>`)
    .join("")}</table><p style="font-family:sans-serif;font-size:12px;color:#888">Sent from the Bijli Medical Centre website. Appointment requests must be confirmed with the patient.</p>`;

  try {
    const r = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: process.env.ENQUIRY_FROM_EMAIL || "Bijli Medical Centre Website <onboarding@resend.dev>",
        to: [process.env.ENQUIRY_TO_EMAIL || "bijlimedicalcentre@gmail.com"],
        reply_to: d.email || undefined,
        subject: `${mode === "booking" ? "Appointment request" : "Website enquiry"} – ${d.name}`,
        html,
      }),
    });
    return NextResponse.json({ ok: true, delivered: r.ok });
  } catch {
    return NextResponse.json({ ok: true, delivered: false });
  }
}
