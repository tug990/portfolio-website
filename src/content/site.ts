/* Edit this file to make the site yours. Copy below is placeholder. */
export const SITE = {
  name: "Insight Lab",
  role: "A non-fiction visual studio by Famecast",
  tagline: "Where the light comes through.",
  description:
    "Documentary films of real work on the ground, for NGOs, companies, government, healthcare, education and real estate.",
  email: "info@insightlab.media",
  // the phone number, as people should read it (e.g. "+91 98765 43210"): on the Contact page
  // once it's filled in (left empty, it isn't shown)
  phone: "+91-9429693622",
  url: "https://www.insightlab.media", // the live site (its address in a shared link's picture)
  socials: [
    { label: "Instagram", href: "https://instagram.com/" },
    { label: "LinkedIn", href: "https://linkedin.com/" },
    { label: "YouTube", href: "https://youtube.com/" },
  ],
};

/*
  The landing (/): `text` under the tagline, a line short enough to quote:
  why real stories matter now, and what Insight Lab does, in plain words
  anyone understands (no film terms); `hint` at its foot, the scroll that
  carries you to the Work page. (SITE.description stays what search
  engines read.)
*/
export const LANDING = {
  // (\u00a0 and \u2011 keep "Insight Lab" and "non-fiction" from breaking across lines)
  text: "In the age of AI, people want to know what is real. Insight\u00a0Lab, a non\u2011fiction visual studio by Famecast, films true stories across India that people can trust.",
  hint: "Scroll to explore our work",
};

/*
  Contact page (/contact). Its hero (components/ContactHero.tsx): `eyebrow`
  and `title` above the door, then the email and phone (SITE); `hint` at its
  foot, to the form. The form below: `formEyebrow`, `formTitle`, `formIntro`;
  `sent`: shown once someone's email app has opened with their message.
*/
export const CONTACT_PAGE = {
  eyebrow: "Get in touch",
  title: "Let us talk",
  hint: "Write to us",
  formEyebrow: "Write to us",
  formTitle: "Start a conversation",
  formIntro: "A few lines are enough: who you are, and the story you'd like to tell.",
  sent: "Your email app has opened with your message. Press send there, and it's on its way to us.",
  // the testimonials' leather box (components/TestimonialDrawer.tsx): the words above it, the label on its front, the words on its strap
  saidEyebrow: "What people say",
  saidTitle: "In their words",
  drawerLabel: "Testimonials",
  drawerSub: "Client feedback",
};

/* About page headline: each word hangs on its own card. */
export const ABOUT_HEADLINE = "We film what is real";
export const ABOUT_INTRO =
  "Insight Lab, a non-fiction studio by Famecast. Documentaries, series and true stories, told with care from first question to final cut.";

/*
  About page, the top: "Know us from the perspective of you". Pick who you
  are and the page tells you what Insight Lab makes for you. `clients` are
  names from WORK_CLIENTS (their films and emblems are shown); leave it empty
  where we haven't worked with one yet (the studio's own films are shown).
  `ask` is the subject line of the email it offers.
*/
export const ABOUT_PERSPECTIVE_TITLE = "Know us from the perspective of you";
/* who we are, in a few lines in the sky between the picker and the door (the studio's own words) */
export const ABOUT_STUDIO =
  "Insight Lab is a non-fiction visual storytelling studio by Famecast. Since 2019, Famecast has built its creative journey around finding and telling stories across diverse landscapes, from major film promotions and election campaigns to government communication and advertising films. Now, Insight Lab takes this legacy forward through documentary filmmaking, ground-level research and cinematic visual journalism.";
export type PerspectiveId =
  "ngo" | "corporate" | "government" | "real-estate" | "education" | "healthcare";
export const ABOUT_PERSPECTIVES: {
  id: PerspectiveId;
  label: string;
  title: string;
  text: string;
  offers: { title: string; text: string }[];
  clients: string[];
  ask: string;
  /*
    optional: a photograph their world opens on (components/AboutSections.tsx, WorldPhoto), in
    two shapes: `wide` for landscape screens, `tall` for portrait ones, each with its `src` and
    `size`; `alt` says what it shows; `tone`: the picture is dark (white words) or light (ink
    words); `words`: where the words go on the wide one, in its empty part: "left" or "right"
    (the picture over the whole screen, kept on `wide.focus`), or "top" (above it: the picture
    then sits at the foot at its own shape on every screen, as the tall one always does), or
    "top-left" / "top-right" (the same, the words above to one side, beside something rising
    on the other);
    `top`: the colour at the pictures' top, which they fade into above them (a picture's own
    `top` if they differ); `fade`: from where to where
    (of a picture's height) that fade runs, solid to clear (cover anything at its top you'd
    rather the words didn't meet); `subject`: how much of each picture, from its foot, holds its
    subject (kept clear of the words; the wide one's counts only with the "top" ones).
  */
  hero?: {
    alt: string;
    tone: "dark" | "light";
    words: "left" | "right" | "top" | "top-left" | "top-right";
    top: string;
    fade: [number, number];
    wide: { src: string; size: [number, number]; focus: string; subject: number; top?: string };
    tall: { src: string; size: [number, number]; subject: number; top?: string };
  };
}[] = [
  {
    id: "ngo",
    label: "NGO",
    title: "Let your donors see the work in the field",
    text: "We film your programmes where they run, with your field team and the communities you work with, so the people who fund you can see the work for themselves instead of only reading about it in a report.",
    offers: [
      {
        title: "Impact documentaries",
        text: "Your project filmed from its start to its end, with the people it works with.",
      },
      {
        title: "Case story films",
        text: "One person your programme worked with, in their own words, for your appeals and social media.",
      },
      {
        title: "Reports on film",
        text: "Your quarterly or annual report as a short film, with your numbers beside the people they belong to.",
      },
    ],
    clients: ["MLINDA Charitable Trust", "Better World Foundation"],
    ask: "A film for our NGO",
    hero: {
      alt: "A child in a blue shirt, seen from above, drawing a school bag with ABC on it in chalk on the road",
      tone: "dark",
      words: "left",
      top: "#282828",
      fade: [0, 0.28],
      wide: { src: "/brand/world-ngo-wide.webp", size: [1672, 941], focus: "72% 50%", subject: 1 },
      tall: { src: "/brand/world-ngo-tall.webp", size: [941, 1671], subject: 0.54 },
    },
  },
  {
    id: "corporate",
    label: "Corporate",
    title: "Let people see the work behind your reports",
    text: "We film your company’s corporate social responsibility (CSR) projects where they run, with your implementing partner, and the people who lead your company, so your board and people outside the company can see the work.",
    offers: [
      {
        title: "CSR films",
        text: "Your projects filmed at the sites, with the people they work with and your own figures on screen.",
      },
      {
        title: "Company films",
        text: "How your company started and how it works today, told by the people who run it.",
      },
      {
        title: "Leadership films",
        text: "Your founder or leaders on film, for the press, award juries, investors and LinkedIn.",
      },
    ],
    clients: [],
    ask: "A film for our company",
    hero: {
      alt: "A man in a suit seen from behind, his jacket a collage of the work a company's films can show: farmers planting rice, students drumming, a crane in flight, women at work, a building among trees; a green field at his feet",
      tone: "light",
      words: "right",
      top: "#f2ece9",
      fade: [0.1, 0.28],
      wide: {
        src: "/brand/world-corporate-wide.webp",
        size: [1672, 941],
        focus: "40% 50%",
        subject: 1,
      },
      tall: { src: "/brand/world-corporate-tall.webp", size: [941, 1672], subject: 0.68 },
    },
  },
  {
    id: "government",
    label: "Government Institution",
    title: "Your schemes, filmed where they reach people",
    text: "We film your department’s work in the field, with the people it reached, so you can show it at a review meeting and it stays on record after you hand over charge.",
    offers: [
      {
        title: "Scheme documentaries",
        text: "How a scheme was carried out in the field, and what changed for the people it reached.",
      },
      {
        title: "Beneficiary stories",
        text: "One person from the beneficiary list, from where they started to where they are now.",
      },
      {
        title: "Documentary series",
        text: "A large programme filmed in episodes, one place or one theme at a time.",
      },
    ],
    clients: [
      "Central Govt. of India",
      "Chhattisgarh Govt.",
      "Jharkhand Govt.",
      "Odisha Govt.",
      "NABARD",
      "SIDHKOFED",
    ],
    ask: "A film for our department",
    hero: {
      alt: "A man in a white kurta and a saffron turban, seen from behind, sitting on a green hill at sunrise, looking out over a metro train on its viaduct, a highway, a cable bridge, a city and solar panels",
      tone: "dark",
      words: "top-right",
      top: "#6a94cb",
      fade: [0, 0.3],
      wide: {
        src: "/brand/world-government-wide.webp",
        size: [1672, 941],
        focus: "50% 50%",
        subject: 0.55,
      },
      tall: {
        src: "/brand/world-government-tall.webp",
        size: [941, 1672],
        subject: 0.5,
        top: "#507fb3",
      },
    },
  },
  {
    id: "real-estate",
    label: "Real Estate Company",
    title: "Films of your projects, from launch to possession",
    text: "We film your sites and the areas around them, so your sales team and channel partners can show buyers the real project, wherever those buyers live.",
    offers: [
      {
        title: "Launch and walkthrough films",
        text: "The actual site and sample flat, ready for launch week and for buyers who can’t visit.",
      },
      {
        title: "Construction progress films",
        text: "An update from site every month or quarter, for your buyers and your RERA progress reports.",
      },
      {
        title: "Handover and track-record films",
        text: "Possession day and the projects you’ve delivered, ready for your next launch.",
      },
    ],
    clients: [],
    ask: "A film for our project",
    hero: {
      alt: "A city and its fields from above at dusk, roads of light running to a glowing map pin in the middle, the sun just set on the horizon",
      tone: "dark",
      words: "top",
      top: "#023d79",
      fade: [0, 0.3],
      wide: {
        src: "/brand/world-real-estate-wide.webp",
        size: [1672, 941],
        focus: "50% 70%",
        subject: 0.53,
      },
      tall: { src: "/brand/world-real-estate-tall.webp", size: [941, 1672], subject: 0.47 },
    },
  },
  {
    // (schools, colleges, universities and every place of learning; its page, /about/education,
    // was /about/university, which still leads there: routes/about.$perspective.tsx)
    id: "education",
    label: "Educational Institution",
    title: "Ordinary days at your school, college or university, on film",
    text: "We film your students and teachers on ordinary days, so families who never visit your campus can see what it’s like to study with you.",
    offers: [
      {
        title: "Campus films",
        text: "An ordinary day with your students and teachers, for families who can’t visit.",
      },
      {
        title: "Student and alumni stories",
        text: "Your current and former students, in their own words.",
      },
      {
        title: "Course and research films",
        text: "How a course is taught and where it leads, and your research explained in plain words.",
      },
    ],
    clients: [],
    ask: "A film for our institution",
    hero: {
      alt: "A student with a backpack running towards an open yellow door standing in the open air, a grand university and a plane in the sky beyond it, books and pages flying behind him",
      tone: "dark",
      words: "top-left",
      top: "#2772be",
      fade: [0, 0.3],
      wide: {
        src: "/brand/world-university-wide.webp",
        size: [1672, 941],
        focus: "50% 50%",
        subject: 0.53,
      },
      tall: {
        src: "/brand/world-university-tall.webp",
        size: [941, 1672],
        subject: 0.55,
        top: "#225899",
      },
    },
  },
  {
    // hospitals, clinics and diagnostic centres, and health programmes
    id: "healthcare",
    label: "Healthcare",
    title: "Films of the work inside your hospital",
    text: "Documentary films made in your wards, outpatient departments and outreach camps with your own doctors, nurses and staff, for the families, referring doctors, partners and nurses you need to reach.",
    offers: [
      {
        title: "Hospital story films",
        text: "How your hospital works, told by the staff who run it.",
      },
      {
        title: "Care explainers",
        text: "What to expect before an admission or a procedure, filmed once by your nurses in the patient’s language.",
      },
      {
        title: "Health awareness films",
        text: "Screening and prevention explained in the local language, by the health workers people already trust.",
      },
    ],
    clients: [],
    ask: "A film for our hospital",
    hero: {
      alt: "A hospital at sunrise, its red cross bright on a white wall, a doctor wheeling a patient along the drive, an ambulance and trees in the warm light",
      tone: "dark",
      words: "left",
      top: "#5a87ac",
      fade: [0, 0.3],
      wide: {
        src: "/brand/world-healthcare-wide.webp",
        size: [1672, 941],
        focus: "62% 50%",
        subject: 0.5,
      },
      tall: { src: "/brand/world-healthcare-tall.webp", size: [941, 1672], subject: 0.48 },
    },
  },
];

/* About page, "Expertise": `tags` is the small line under each description. */
export const EXPERTISE = [
  {
    title: "Development",
    text: "Ideas shaped into stories worth telling, with the research done before anything is filmed.",
    tags: "Research, access, treatments, pitching",
  },
  {
    title: "Documentary Production",
    text: "Feature films, series and shorts, from the first interview to the final cut.",
    tags: "Features, docu-series, shorts",
  },
  {
    title: "Branded Non-Fiction",
    text: "True stories for brands and creators, told with a documentary eye.",
    tags: "Brand films, campaigns, creator series",
  },
  {
    title: "Post-Production",
    text: "Edit, grade, sound and delivery under one roof.",
    tags: "Edit, colour, sound, delivery",
  },
];

export const APPROACH = [
  {
    from: "Answers first",
    to: "Questions first",
    text: "We ask better questions before pointing a camera at anything.",
  },
  {
    from: "Make it loud",
    to: "Make it matter",
    text: "Every creative decision has to earn its place on screen.",
  },
  {
    from: "Good enough",
    to: "Never settle",
    text: "We keep refining until the story feels true.",
  },
];

export const FAQ = [
  {
    q: "What kinds of projects do you take on?",
    a: "Documentaries, docu-series and branded non-fiction. Replace this with your own answer.",
  },
  { q: "How long does a project take?", a: "Replace this with your typical timeline." },
  { q: "Who owns the work?", a: "Replace this with your rights and licensing policy." },
];

/* About page, "Our story": the work history timeline. Oldest first.
   `year` places it on the timeline; `years` is how the date reads. */
export const HISTORY: {
  year: number;
  years: string;
  title: string;
  place: string;
  text: string;
}[] = [
  {
    year: 2018,
    years: "2018 to 2021",
    title: "Replace with a role",
    place: "Company or project, City",
    text: "One or two sentences about what you did here and what you learned.",
  },
  {
    year: 2021,
    years: "2021 to 2024",
    title: "Replace with a role",
    place: "Company or project, City",
    text: "One or two sentences about what you did here and what you learned.",
  },
  {
    year: 2024,
    years: "2024 to present",
    title: "Insight Lab opens",
    place: "Famecast, India",
    text: "A non-fiction studio for documentaries, series and true stories.",
  },
];

/*
  "In their words": not shown now (taken off the About page's perspectives; the Contact page's
  drawer is unused too), kept to bring back. Voices
  from our films: what people say on camera, word for word from the films' English subtitles
  ("…" where a few words are left out), under their names and roles as the films' own captions
  give them; `company` is where (the card's label and its tab). `film`: the film's slug, for
  a button that opens it. `image`: their face, a frame of
  the film cropped to a square (256 × 256, public/voices/; shown in grey). `highlight`: a few of
  its words, marked with the tricolour. No `stars`: these people didn't rate us. A client's own
  words, once they give them, can join: their name, role and company.
*/
export const TESTIMONIALS: {
  quote: string;
  highlight?: string;
  name: string;
  role: string;
  company: string;
  stars?: number;
  image?: string;
  film?: string; // the slug of the film it's from (content/projects.ts): a button to watch it
}[] = [
  {
    // Lucknow: Swachh Bharat Mission, 2:09–2:14
    quote: "Everyone at home is still asleep. I quietly get up and put on my uniform.",
    highlight: "I quietly get up",
    name: "Durgawati",
    role: "Sanitation worker, Nagar Nigam",
    company: "Lucknow",
    image: "/voices/durgawati.webp",
    film: "lucknow-swachh-bharat",
  },
  {
    // Mallakhamb, 1:45–1:53
    quote:
      "I was unable to make it to the Olympics personally… I intend to create an environment that will enable these children to reach the Olympics. That is my dream.",
    highlight: "That is my dream",
    name: "Manoj Prasad",
    role: "Ex-army man, mallakhamb coach",
    company: "Abujhmad",
    image: "/voices/manoj-prasad.webp",
    film: "mallakhamb",
  },
  {
    // Light Over Shadows, 3:57–4:01
    quote:
      "The fear of snakes and scorpions is gone from their lives. Now every home has electricity.",
    highlight: "every home has electricity",
    name: "Aarti Tati",
    role: "Sarpanch, Palnar",
    company: "Bastar",
    image: "/voices/aarti-tati.webp",
    film: "light-over-shadows",
  },
  {
    // Maa Subhadra, 3:33
    quote: "The money I received has helped me a lot.",
    highlight: "helped me a lot",
    name: "Prabhati Behra",
    role: "Subhadra Yojana beneficiary",
    company: "Odisha",
    image: "/voices/prabhati-behra.webp",
    film: "maa-subhadra",
  },
  {
    // Banarasi Shehnai, 3:20–3:23
    quote: "My father taught me this art and gave me a means of earning my livelihood.",
    highlight: "My father taught me this art",
    name: "Ramesh Kumar",
    role: "GI-certified shehnai artisan",
    company: "Banaras",
    image: "/voices/ramesh-kumar.webp",
    film: "banarasi-shehnai",
  },
  {
    // Sohrai-Khovar: A Living Heritage, 3:38
    quote: "It's no longer just art, it's a movement.",
    highlight: "it's a movement",
    name: "Gustav Imam",
    role: "Curator, Sanskriti Museum",
    company: "Jharkhand",
    image: "/voices/gustav-imam.webp",
    film: "sohrai-khovar",
  },
];

/* About page, "Worked with": who you made things for. */
export const CLIENTS: { year: number; name: string; field: string; work: string }[] = [
  { year: 2025, name: "Client one", field: "Field", work: "Documentary, series" },
  { year: 2024, name: "Client two", field: "Field", work: "Brand film" },
  { year: 2024, name: "Client three", field: "Field", work: "Docu-series" },
  { year: 2023, name: "Client four", field: "Field", work: "Short film" },
  { year: 2022, name: "Client five", field: "Field", work: "Campaign" },
];

/* About page, "At the bench": the team. `image` is optional (a portrait in public/). */
export const TEAM: {
  name: string;
  role: string;
  image?: string;
  links: { label: string; href: string }[];
}[] = [
  {
    name: "Your name",
    role: "Founder, director",
    links: [{ label: "Instagram", href: "https://instagram.com/" }],
  },
  {
    name: "Team member",
    role: "Producer",
    links: [{ label: "LinkedIn", href: "https://linkedin.com/" }],
  },
  {
    name: "Team member",
    role: "Editor",
    links: [{ label: "Vimeo", href: "https://vimeo.com/" }],
  },
];
export const TEAM_INTRO =
  "Replace this with a line about the team: where you work from and how you work together.";

/* About page, "Awards". `project` is a slug from projects.ts: hovering the
   prize shows that project's image. Leave the list empty to hide the section. */
export const AWARDS: { name: string; result: string; year: number; project?: string }[] = [
  { name: "Festival or award", result: "Winner", year: 2025, project: "sample-documentary" },
  { name: "Festival or award", result: "Official selection", year: 2024, project: "sample-series" },
  { name: "Festival or award", result: "Nominee", year: 2024, project: "sample-short" },
];

/*
  Work page (/projects). Its hero (components/work/WorkHero.tsx): `title`,
  large, on a line of the tricolour; `tagline` under it, smaller; `text`,
  smaller still; `hint` at the foot. `intro`: the page's description for
  search engines.

  `names`: India in the languages of India, each in its own script, that the
  title shapeshifts through after resting on INDIA (in this order; `script`
  picks its typeface). They're drawn from outlines: after changing them, run
  scripts/india-outlines.py to redraw them. One entry per spelling, with every
  language that writes it so; together they cover all 22 of the Constitution's
  languages. From Wikidata's names for India (Q668); Dogri and Bodo, which
  it doesn't list, write भारत as Hindi does.
*/
export type IndianScript =
  | "devanagari"
  | "bengali"
  | "tamil"
  | "gujarati"
  | "telugu"
  | "gurmukhi"
  | "arabic"
  | "kannada"
  | "odia"
  | "malayalam"
  | "olchiki"
  | "meetei";
export const WORK_PAGE = {
  names: [
    {
      word: "भारत",
      script: "devanagari",
      langs: "Hindi, Marathi, Nepali, Maithili, Konkani, Dogri, Bodo",
    },
    { word: "ভারত", script: "bengali", langs: "Bengali" },
    { word: "இந்தியா", script: "tamil", langs: "Tamil" },
    { word: "ભારત", script: "gujarati", langs: "Gujarati" },
    { word: "భారతదేశం", script: "telugu", langs: "Telugu" },
    { word: "ਭਾਰਤ", script: "gurmukhi", langs: "Punjabi" },
    { word: "بھارت", script: "arabic", langs: "Urdu" },
    { word: "ಭಾರತ", script: "kannada", langs: "Kannada" },
    { word: "ଭାରତ", script: "odia", langs: "Odia" },
    { word: "ഇന്ത്യ", script: "malayalam", langs: "Malayalam" },
    { word: "ᱥᱤᱧᱚᱛ", script: "olchiki", langs: "Santali" },
    { word: "ভাৰত", script: "bengali", langs: "Assamese" },
    { word: "ꯏꯟꯗꯤꯌꯥ", script: "meetei", langs: "Manipuri" },
    { word: "ڀارت", script: "arabic", langs: "Sindhi" },
    { word: "भारतम्", script: "devanagari", langs: "Sanskrit" },
    { word: "ہِندوستان", script: "arabic", langs: "Kashmiri" },
  ] as { word: string; script: IndianScript; langs: string }[],
  title: "India",
  tagline: "Our Story – Our Identity",
  text: "Insight Lab celebrates the soul of India through its people, culture, heritage, achievements and untold stories.",
  hint: "Scroll",
  intro: "Documentaries, impact films and campaigns for people, communities and change.",
};

/*
  The studio's clients. On the Work page, "Initiatives of": a glass pill per
  client, in this order (ClientBadge in components/work/WorkUI.tsx), and
  picking one shows only that client's films (a film is theirs when its
  `client` in projects.ts is exactly this `name`). On a film's page, the
  client card: their emblem, their name (in `color`), and `about`.

    mark        their emblem, exactly as on their badge (cut out, background
                removed), in public/clients/marks/
    markIsLogo  the mark is their whole logo, name included (no words beside it)
    small, big  the words beside the emblem on their pill, as on their badge:
                a small line above, a big line in `color`
    rule        the line under the words: India's tricolour, or SIDHKOFED's
    color       their name's colour
    about       a line about them on a film's page (optional)
    works       what a film of theirs is based on, as its card and page say
                ("Based on schemes of …", lib/work.ts `creditOf`): a
                government's `schemes` (the default), or a trust's or a
                foundation's `programmes`
*/
export type WorkClient = {
  name: string;
  mark: string;
  markIsLogo?: boolean;
  small?: string;
  big?: string;
  rule?: "tricolour" | "sidhkofed";
  color: string;
  about?: string;
  works?: "schemes" | "programmes";
};
export const WORK_CLIENTS: WorkClient[] = [
  {
    name: "Central Govt. of India",
    mark: "/clients/marks/central-govt-of-india.webp",
    small: "Central",
    big: "Govt. of India",
    rule: "tricolour",
    color: "#15172b",
  },
  {
    name: "Chhattisgarh Govt.",
    mark: "/clients/marks/chhattisgarh-govt.webp",
    small: "Government of",
    big: "Chhattisgarh",
    rule: "tricolour",
    color: "#14592a",
  },
  {
    name: "Jharkhand Govt.",
    mark: "/clients/marks/jharkhand-govt.webp",
    small: "Government of",
    big: "Jharkhand",
    rule: "tricolour",
    color: "#14522a",
  },
  {
    name: "Odisha Govt.",
    mark: "/clients/marks/odisha-govt.webp",
    small: "Government of",
    big: "Odisha",
    rule: "tricolour",
    color: "#13256b",
  },
  {
    name: "NABARD",
    mark: "/clients/marks/nabard.webp",
    small: "National Bank for Agriculture and Rural Development",
    big: "NABARD",
    color: "#176b2c",
    about: "Rural development, livelihoods and sustainable growth.",
  },
  {
    name: "SIDHKOFED",
    mark: "/clients/marks/sidhkofed.webp",
    big: "SIDHKOFED",
    rule: "sidhkofed",
    color: "#14522a",
  },
  {
    name: "MLINDA Charitable Trust",
    mark: "/clients/marks/mlinda.webp",
    markIsLogo: true,
    color: "#111111",
    works: "programmes",
  },
  {
    name: "Better World Foundation",
    mark: "/clients/marks/better-world-foundation.webp",
    markIsLogo: true,
    color: "#13426b",
    works: "programmes",
  },
];

/* Footer: the big line over its picture, the small label under it, and the call. */
export const CTA = {
  title: "Tell us the story you want to tell.",
  label: "Start a conversation",
  call: { label: "Book a call", href: "mailto:info@insightlab.media?subject=A%20call" },
};
