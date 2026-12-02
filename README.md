# Bijli Medical Centre — Website (Version 1)

Next.js 15 · TypeScript · Tailwind CSS 4 · Framer Motion · Lucide icons. No database.

## Edit practice details
All practice info lives in `src/lib/site.ts` (contacts, branches, hours, doctor, socials).
Services: `src/lib/services.ts` · Blog: `src/lib/blog.ts` · Testimonials (approved only): `src/lib/testimonials.ts`.

- Doctor photo: add `public/images/dr-bijli.jpg` and set `doctor.photo = "/images/dr-bijli.jpg"`.
- Social links: fill in `practice.social` (only verified URLs; empty ones are hidden).

## Enquiry forms
Forms post to `/api/enquiry` (stateless). Set `RESEND_API_KEY` (and optionally `ENQUIRY_TO_EMAIL`, `ENQUIRY_FROM_EMAIL`)
on Vercel to email enquiries to the practice. Without it, the form hands off to WhatsApp / email automatically.

## Dev
```
npm install
npm run dev
```
