// Central practice information. Update here and it flows through the whole site.

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://bijli-medical.vercel.app";

export const practice = {
  name: "Bijli Medical Centre",
  shortName: "Bijli Medical",
  tagline: "Caring for every heartbeat of our community",
  description:
    "Bijli Medical Centre is a family general practice serving Osizweni, Madadeni and greater Newcastle, KwaZulu-Natal — offering check-ups, acute and chronic care, minor procedures, IV drips, assessments and more. Walk-ins welcome.",
  email: "bijlimedicalcentre@gmail.com",
  whatsapp: {
    display: "071 265 3538",
    intl: "27712653538",
  },
  phone: {
    display: "071 265 3538",
    tel: "+27712653538",
  },
  reception: {
    display: "064 509 7231",
    tel: "+27645097231",
  },
  walkIns: true,
  // Add verified social profile URLs here. Empty entries are not rendered.
  social: {
    facebook: "",
    instagram: "",
    tiktok: "",
  } as Record<string, string>,
};

export const doctor = {
  name: "Dr M.F.A. Bijli",
  title: "General Practitioner",
  prNumber: "1311026",
  // Drop the supplied photograph into /public/images/dr-bijli.jpg and set this path.
  photo: "" as string,
  // Verified qualifications only. Leave empty until confirmed with the doctor.
  qualifications: [] as string[],
  bio: [
    "Dr M.F.A. Bijli leads Bijli Medical Centre with a simple aim: to give the people of Osizweni, Madadeni and Newcastle a family doctor they can reach easily and trust completely.",
    "The practice offers everyday general practice care — from check-ups and chronic medication reviews to minor procedures and workplace assessments — with the time and respect every patient deserves.",
  ],
};

export type Branch = {
  id: "osizweni" | "madadeni";
  name: string;
  status?: string;
  addressLines: string[];
  mapQuery: string;
  note?: string;
};

export const branches: Branch[] = [
  {
    id: "osizweni",
    name: "Osizweni Branch",
    addressLines: ["BP Osizweni Garage", "John Stone Farm", "Plus code: 64F5+8R, Osizweni"],
    mapQuery: "64F5+8R Osizweni, Newcastle, KwaZulu-Natal",
    note: "Located at the BP Osizweni Garage.",
  },
  {
    id: "madadeni",
    name: "Madadeni Branch",
    status: "Opening soon",
    addressLines: [
      "H ERF 15, Section 6",
      "Mad 3 Street / Inkhosi Bungane Road",
      "Madadeni, Newcastle, 2940",
    ],
    mapQuery: "Inkhosi Bungane Road, Madadeni, Newcastle, 2940",
  },
];

export const mapEmbedUrl = (q: string) =>
  `https://www.google.com/maps?q=${encodeURIComponent(q)}&output=embed`;
export const directionsUrl = (q: string) =>
  `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(q)}`;

export const hours = [
  { day: "Monday – Friday", time: "09:00 – 17:00", days: [1, 2, 3, 4, 5], open: "09:00", close: "17:00" },
  { day: "Saturday", time: "09:00 – 13:00", days: [6], open: "09:00", close: "13:00" },
  { day: "Sunday", time: "10:00 – 12:00", days: [0], open: "10:00", close: "12:00" },
];

export const waLink = (text?: string) =>
  `https://wa.me/${practice.whatsapp.intl}${text ? `?text=${encodeURIComponent(text)}` : ""}`;

export const nav = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/services", label: "Services" },
  { href: "/blog", label: "Health Blog" },
  { href: "/contact", label: "Contact" },
];
