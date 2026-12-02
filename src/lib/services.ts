export type Service = {
  slug: string;
  title: string;
  short: string;
  description: string;
  icon:
    | "TestTubeDiagonal"
    | "HeartPulse"
    | "UserRound"
    | "Bandage"
    | "Flower2"
    | "Activity"
    | "Pill"
    | "Waypoints"
    | "Droplets"
    | "Car"
    | "BriefcaseMedical"
    | "ShieldPlus";
  status: "available" | "coming-soon" | "by-appointment";
  featured?: boolean;
  points?: string[];
};

export const services: Service[] = [
  {
    slug: "check-ups-blood-tests",
    title: "Medical Check-ups & Blood Tests",
    short: "Routine health checks and blood tests to keep you ahead of your health.",
    description:
      "Regular check-ups help pick up health concerns early. We offer general health assessments and arrange blood tests, with results discussed with you by the doctor.",
    icon: "TestTubeDiagonal",
    status: "available",
    featured: true,
    points: ["General health assessments", "Blood tests", "Results explained clearly"],
  },
  {
    slug: "acute-chronic-care",
    title: "Acute & Chronic Care",
    short: "Same-day care when you're unwell and ongoing support for long-term conditions.",
    description:
      "From flu, infections and sudden illness to ongoing care for conditions such as high blood pressure and diabetes, we provide consultations, follow-ups and medication reviews.",
    icon: "HeartPulse",
    status: "available",
    featured: true,
    points: ["Consultations for sudden illness", "Chronic condition follow-ups", "Medication reviews"],
  },
  {
    slug: "mens-health",
    title: "Men's Health Clinic",
    short: "A dedicated, private space for men's health concerns.",
    description:
      "A dedicated men's health clinic is being prepared. In the meantime, our doctor is available for any men's health concern during normal consultations.",
    icon: "UserRound",
    status: "coming-soon",
  },
  {
    slug: "minor-procedures-trauma",
    title: "Minor Procedures & Trauma Care",
    short: "Prompt attention for minor injuries, wounds and small procedures.",
    description:
      "We attend to minor injuries and wounds and perform minor procedures in the rooms. Serious emergencies should always go to the nearest hospital emergency unit.",
    icon: "Bandage",
    status: "available",
    featured: true,
    points: ["Wound care & dressings", "Minor injuries", "In-room minor procedures"],
  },
  {
    slug: "womens-health-family-planning",
    title: "Women's Health & Family Planning",
    short: "Women's health and family planning services, coming soon.",
    description:
      "A dedicated women's health and family planning service is coming soon. Until then, please speak to the doctor during a normal consultation.",
    icon: "Flower2",
    status: "coming-soon",
  },
  {
    slug: "pain-management",
    title: "Pain Management Clinic",
    short: "Assessment and management plans for acute and ongoing pain.",
    description:
      "Pain affects every part of daily life. The doctor will assess the cause of your pain and work with you on a management plan suited to you.",
    icon: "Activity",
    status: "available",
    featured: true,
  },
  {
    slug: "dispensing",
    title: "Dispensing Medication",
    short: "Receive your prescribed medication on-site after your consultation.",
    description:
      "Medication prescribed during your consultation can be dispensed at the practice, saving you an extra trip.",
    icon: "Pill",
    status: "available",
  },
  {
    slug: "specialist-referrals",
    title: "Specialist Referrals",
    short: "Referral to specialists when your care needs it.",
    description:
      "When further investigation or specialist care is needed, the doctor will refer you to the appropriate specialist and provide the necessary referral letter.",
    icon: "Waypoints",
    status: "available",
  },
  {
    slug: "iv-drips",
    title: "IV Drips",
    short: "Medicinal, Rehydration, Detox, Skin Glow and Umvusa Nkunzi drips.",
    description:
      "We offer medicinal and rehydration drips as well as Detox, Skin Glow and Umvusa Nkunzi drips. Every drip is given only after a doctor's assessment confirms it is suitable for you.",
    icon: "Droplets",
    status: "available",
    featured: true,
    points: ["Medicinal", "Rehydration", "Detox", "Skin Glow", "Umvusa Nkunzi"],
  },
  {
    slug: "pdp-assessments",
    title: "PDP Assessments",
    short: "Medical assessments for Professional Driving Permit applications.",
    description:
      "Medical examinations and completion of the medical certificate required for your Professional Driving Permit (PDP) application or renewal.",
    icon: "Car",
    status: "available",
  },
  {
    slug: "pre-employment",
    title: "Pre-employment Assessments",
    short: "Fitness-for-work medicals for job seekers and employers.",
    description:
      "Pre-employment medical assessments for individuals and employers. Contact us to discuss the specific requirements of the position.",
    icon: "BriefcaseMedical",
    status: "available",
  },
  {
    slug: "circumcision",
    title: "Circumcision",
    short: "Medical circumcision — by appointment only.",
    description:
      "Medical male circumcision is available by appointment only. Please book ahead so the doctor can consult with you beforehand and explain the procedure and aftercare.",
    icon: "ShieldPlus",
    status: "by-appointment",
    featured: true,
  },
];

export const statusLabel: Record<Service["status"], string> = {
  available: "Available",
  "coming-soon": "Coming soon",
  "by-appointment": "By appointment only",
};

export const bookableServices = services.filter((s) => s.status !== "coming-soon");
