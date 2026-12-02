export const categories = [
  "General Health",
  "Men's Health",
  "Women's Health",
  "Chronic Conditions",
  "Preventative Healthcare",
  "Wellness and Lifestyle",
] as const;

export type Category = (typeof categories)[number];

export type Block =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "note"; text: string };

export type Post = {
  slug: string;
  title: string;
  excerpt: string;
  category: Category;
  date: string; // ISO
  readMinutes: number;
  body: Block[];
};

export const posts: Post[] = [
  {
    slug: "when-to-see-a-doctor-for-flu",
    title: "Flu or Something More? When to See a Doctor",
    excerpt:
      "Most colds and flu settle with rest, but some symptoms need a doctor's attention. Here's how to tell the difference.",
    category: "General Health",
    date: "2026-11-20",
    readMinutes: 4,
    body: [
      { type: "p", text: "Colds and flu are among the most common reasons people feel unwell, especially when the seasons change. Most of the time, the body recovers on its own within a week or two with rest, fluids and simple care at home." },
      { type: "h2", text: "Caring for yourself at home" },
      { type: "ul", items: ["Rest as much as you can and stay home to avoid spreading the infection.", "Drink plenty of fluids — water, clear soups and rooibos tea are good options.", "Wash your hands often and cover coughs and sneezes.", "Ask a pharmacist or doctor before giving any medication to children."] },
      { type: "h2", text: "Signs you should see a doctor" },
      { type: "ul", items: ["A fever that lasts more than three days, or a very high fever.", "Shortness of breath, chest pain or wheezing.", "Symptoms that improve and then suddenly get worse.", "Signs of dehydration such as very little urine, dizziness or a dry mouth.", "You are pregnant, elderly, or living with a chronic condition such as diabetes, asthma or heart disease."] },
      { type: "note", text: "If someone has severe difficulty breathing, is confused, or cannot be woken, go to the nearest emergency unit or call an ambulance immediately." },
      { type: "p", text: "If you're unsure, it is always better to be checked. Our team can assess you and advise on the right treatment for your situation." },
    ],
  },
  {
    slug: "mens-health-checks-that-matter",
    title: "Men's Health: The Check-ups That Matter",
    excerpt:
      "Many men only see a doctor when something is wrong. A few routine checks can help catch problems early.",
    category: "Men's Health",
    date: "2026-11-12",
    readMinutes: 4,
    body: [
      { type: "p", text: "Men are often less likely than women to visit a doctor for routine care. Yet many common conditions — like high blood pressure, diabetes and high cholesterol — can develop for years without any symptoms." },
      { type: "h2", text: "Checks worth discussing with your doctor" },
      { type: "ul", items: ["Blood pressure — ideally checked at least once a year.", "Blood sugar, especially if diabetes runs in your family or you are overweight.", "Cholesterol, as advised by your doctor based on your age and risk.", "Prostate health — speak to your doctor about whether screening is right for you, usually from middle age.", "HIV and sexual health testing."] },
      { type: "h2", text: "Don't ignore these signs" },
      { type: "ul", items: ["Changes in urination, such as needing to go often at night.", "Unexplained weight loss or constant tiredness.", "Chest pain or shortness of breath during activity.", "Low mood, stress or trouble sleeping that won't go away."] },
      { type: "p", text: "Looking after your health is not a sign of weakness — it is how you stay strong for the people who depend on you. A dedicated Men's Health Clinic is coming soon at Bijli Medical Centre; until then, our doctor is available for any men's health concern." },
    ],
  },
  {
    slug: "womens-health-routine-screening",
    title: "Women's Health: A Guide to Routine Screening",
    excerpt:
      "Regular screening is one of the most effective ways to protect your health at every stage of life.",
    category: "Women's Health",
    date: "2026-11-05",
    readMinutes: 4,
    body: [
      { type: "p", text: "Women's health needs change through life — from the teenage years, through pregnancy and family planning, to menopause and beyond. Routine screening helps find many conditions early, when they are easier to treat." },
      { type: "h2", text: "Screening to ask about" },
      { type: "ul", items: ["Cervical screening (Pap smear) — ask your doctor or clinic how often you should be screened.", "Breast awareness — know how your breasts normally look and feel, and report any changes.", "Blood pressure and blood sugar checks.", "HIV and sexual health testing.", "Bone health after menopause."] },
      { type: "h2", text: "When to make an appointment" },
      { type: "ul", items: ["A lump or change in your breast or armpit.", "Bleeding between periods or after sex, or any bleeding after menopause.", "Pelvic pain that does not go away.", "Questions about contraception or planning a pregnancy."] },
      { type: "p", text: "A dedicated Women's Health and Family Planning service is coming soon at Bijli Medical Centre. In the meantime, you are welcome to discuss any concern with the doctor during a consultation." },
    ],
  },
  {
    slug: "living-well-with-high-blood-pressure",
    title: "Living Well with High Blood Pressure",
    excerpt:
      "High blood pressure often has no symptoms, but with regular care it can be well controlled.",
    category: "Chronic Conditions",
    date: "2026-10-28",
    readMinutes: 5,
    body: [
      { type: "p", text: "High blood pressure (hypertension) is very common in South Africa. It is often called a 'silent' condition because many people feel completely well — yet over time it can raise the risk of stroke, heart disease and kidney problems." },
      { type: "h2", text: "Taking your medication" },
      { type: "ul", items: ["Take your medication every day, even when you feel well.", "Don't stop or change your dose without speaking to your doctor.", "Collect your chronic medication on time so you don't run out.", "Bring all your medication with you to follow-up visits."] },
      { type: "h2", text: "Everyday habits that help" },
      { type: "ul", items: ["Use less salt and limit salty processed foods such as stock cubes, polony and chips.", "Eat more vegetables, fruit and whole grains.", "Move your body — a brisk 30-minute walk on most days makes a difference.", "Limit alcohol and avoid smoking.", "Have your blood pressure checked regularly."] },
      { type: "note", text: "A severe headache, chest pain, sudden weakness on one side of the body, or difficulty speaking can be signs of an emergency. Seek urgent medical help." },
      { type: "p", text: "Regular follow-ups allow your doctor to see how well your treatment is working and adjust it when needed." },
    ],
  },
  {
    slug: "why-regular-check-ups-matter",
    title: "Why Regular Check-ups Matter — Even When You Feel Fine",
    excerpt:
      "Preventative care helps find health problems before they become serious. Here's what a check-up can include.",
    category: "Preventative Healthcare",
    date: "2026-10-18",
    readMinutes: 3,
    body: [
      { type: "p", text: "Many serious health problems start quietly. A regular check-up gives you and your doctor a chance to spot early warning signs and take action before they become harder to treat." },
      { type: "h2", text: "What a check-up may include" },
      { type: "ul", items: ["A conversation about your health, lifestyle and family history.", "Blood pressure, weight and other basic measurements.", "Blood tests where appropriate — for example sugar or cholesterol.", "Advice on screening and vaccinations suited to your age."] },
      { type: "h2", text: "How to prepare" },
      { type: "ul", items: ["Bring a list of any medication you take, including supplements.", "Write down any questions or symptoms you want to discuss.", "Ask whether you need to fast before a blood test."] },
      { type: "p", text: "How often you need a check-up depends on your age, health and risk factors. Our doctor can advise on what is right for you." },
    ],
  },
  {
    slug: "staying-hydrated-in-kzn-summer",
    title: "Staying Hydrated in the KZN Summer Heat",
    excerpt:
      "Hot, humid days make it easy to lose more fluid than you realise. Simple habits help you stay well.",
    category: "Wellness and Lifestyle",
    date: "2026-10-08",
    readMinutes: 3,
    body: [
      { type: "p", text: "Summer in KwaZulu-Natal can be hot and humid, and the body loses fluid through sweat throughout the day. Staying hydrated helps your energy, concentration and overall wellbeing." },
      { type: "h2", text: "Simple hydration habits" },
      { type: "ul", items: ["Keep a bottle of water with you and sip throughout the day.", "Drink more when you are active, working outdoors or travelling.", "Eat water-rich foods like watermelon, oranges and cucumber.", "Limit sugary fizzy drinks and alcohol, which don't hydrate well."] },
      { type: "h2", text: "Signs of dehydration" },
      { type: "ul", items: ["Thirst, a dry mouth and dark yellow urine.", "Headache, tiredness or dizziness.", "In children: fewer wet nappies, sunken eyes or unusual sleepiness."] },
      { type: "note", text: "Young children, older adults and people with chronic illness are more at risk. If someone with vomiting or diarrhoea cannot keep fluids down, see a doctor promptly." },
    ],
  },
];

export const getPost = (slug: string) => posts.find((p) => p.slug === slug);

export const formatDate = (iso: string) =>
  new Date(iso + "T00:00:00").toLocaleDateString("en-ZA", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
