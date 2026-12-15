// Homepage content. Anything edited in /studio shows instead of what is written here.

// Drop photos into /public and set their paths here, e.g. "/projects/hero.jpg".
export const images = {
  hero: null as string | null,
  steedArt: "https://res.cloudinary.com/jtuehjzg/image/upload/v1793971465/steedart/portfolio/gerrys-visa-office-karachi/seqjpvren3jl7lahdllk.webp" as string | null,
};

export const industries = [
  "Interior designers",
  "Renovation and turnkey contractors",
  "Kitchen and cabinet makers",
  "Furniture makers",
  "Architects",
];

export type SystemPart = {
  icon: "pin" | "send" | "search" | "browser";
  title: string;
  tag?: { label: string; tone: "mint" | "neutral" };
  body: string;
};

export const systemParts: SystemPart[] = [
  {
    icon: "send",
    title: "Paid social",
    body: "Meta ads that put your finished projects in front of homeowners in your service area. We write, design, launch and adjust them every week.",
  },
  {
    icon: "search",
    title: "Google Ads",
    tag: { label: "Growth", tone: "mint" },
    body: "Search ads that put you at the top when homeowners in your area search for the work you want more of. Every keyword is judged on visits booked.",
  },
  {
    icon: "pin",
    title: "Google Business Profile",
    body: 'Where homeowners find you when they search "kitchen renovation near me." We set it up properly, post weekly, add project photos and manage your reviews.',
  },
  {
    icon: "browser",
    title: "Website",
    tag: { label: "Add-on", tone: "neutral" },
    body: "A fast portfolio site with one job: get the right visitor to book a call. We keep it updated and run local SEO for the areas you serve.",
  },
];

export const processSteps = [
  {
    when: "Week 1",
    title: "Strategy call",
    body: "We learn your services, price range, service area and the projects you want more of.",
  },
  {
    when: "Weeks 1 to 2",
    title: "Setup",
    body: "We build or fix your Google Business Profile, ad accounts and tracking, plus your website if you add it. On Growth, we also set up your booking calendar and the questions we ask every lead.",
  },
  {
    when: "Week 3",
    title: "Launch",
    body: "First campaigns go live. On Growth, we start contacting every lead and booking visits into your calendar.",
  },
  {
    when: "Every month after",
    title: "Report and review",
    body: "Consultations booked, cost per booked consultation and what we're changing next, followed by a review call.",
  },
];

/** The strip under the hero. Steed Art's four months, as published in the case study. */
export const resultsStrip = {
  stats: [
    { value: "415", label: "Enquiries generated" },
    { value: "55", label: "Site visits booked" },
    { value: "5", label: "Projects signed" },
    { value: "4 months", label: "Campaign length" },
  ],
  source: "Steed Art campaign results",
  href: "/results/steed-art",
};

export const steedArtStats = [
  { value: "40x", label: "gross profit on ad spend" },
  { value: "55", label: "highly interested visits booked" },
  { value: "5", label: "high-ticket projects closed" },
];

export const steedArtQuote = {
  text: "I never would have thought a simple commitment could lead to so many clients and such high-quality leads.",
  name: "Mohtashim Ahmed Khilji",
  role: "Founder, Steed Art",
};

// Other industries shown on the homepage. Set image to a screenshot path in /public.
export const otherWork = [
  {
    industry: "Real estate",
    client: "Ottoman Estate",
    work: "Website rebuilt from scratch, SEO, social media and Google Business Profile",
    stat: "4x more clicks from Google",
    image: "/images/results/ottoman-estate.webp" as string | null,
  },

];

export const plans = [
  {
    name: "Basic",
    price: "$1,499",
    blurb: "We generate the enquiries. You handle the conversations.",
    featured: false,
    features: [
      "Meta ads strategy, creative and weekly management",
      "Google Business Profile setup and ongoing management",
      "Ad account, pixel and conversion tracking setup",
      "Every lead sent to you the moment it comes in",
      "Monthly report and review call",
    ],
  },
  {
    name: "Growth",
    price: "$2,499",
    blurb: "We generate the enquiries, qualify prospects and book your site visits.",
    featured: true,
    features: [
      "Everything in Basic",
      "Google Ads search campaigns for the work you want more of",
      "Appointment setting: we contact every lead, qualify them and book the visit into your calendar",
      "Confirmations and reminders before every visit",
    ],
  },
];

export const addOns = [
  { name: "Website build", note: "Add-on, one time", price: "$699 CAD" },
  { name: "Website care and local SEO", note: "Add-on, monthly", price: "$149 CAD/mo" },
];

export const comparison = {
  columns: ["My Lead Partner", "Freelancer", "Generalist agency", "In-house hire"],
  rows: [
    {
      label: "Covers Meta ads, Google Ads, Google profile and website",
      cells: ["Yes", "Usually one channel", "Often, as separate packages", "One person stretched across all"],
    },
    {
      label: "Books the site visits for you",
      cells: ["Yes, on Growth", "Rarely", "Rarely", "Only if you hire for it"],
    },
    {
      label: "Knows interior and renovation buyers",
      cells: ["Yes, it's all we do", "Rarely", "Rarely", "Depends on the hire"],
    },
    {
      label: "Measured on booked consultations",
      cells: ["Yes", "Usually clicks or posts", "Usually reach and leads", "Up to you to set"],
    },
    {
      label: "Commitment",
      cells: ["Month to month", "Varies", "Often 6 to 12 month contracts", "Salary, benefits, hiring time"],
    },
    {
      label: "Monthly cost",
      cells: ["From CAD $1,499", "Varies", "Varies", "Full salary"],
    },
  ],
};

export const goodFit = [
  "Have finished projects you can photograph. Your work is the ad.",
  "Do projects big enough that one new client pays for months of marketing",
  "Can put at least CAD $1,000/month into ads and have room for new projects",
];

export const notFit = [
  "Want the cheapest possible leads and don't mind if they never book",
  "Have no completed projects to show yet",
  "Want a one-off campaign rather than a partner who's there every month",
];

export const faqs = [
  {
    q: "Is ad spend included in the plan?",
    a: "No. You pay Meta and Google directly from your own ad accounts, so you always see exactly where the money goes. We recommend starting at CAD $1,000/month or more.",
  },
  {
    q: "Do you really book the site visits for us?",
    a: "On Growth, yes. We contact every new lead, ask the qualifying questions we agree with you, and book the visit straight into your calendar with the project notes attached. You just show up.",
  },
  {
    q: "How do you decide who is qualified?",
    a: "You do. At onboarding we agree what a good client looks like for your firm: project type, area, budget range, timeline and who makes the decision. On Growth, we only book visits with people who meet it, and log why the others didn't.",
  },
  {
    q: "How soon will I see results?",
    a: "Setup takes about two weeks and campaigns go live in week three. The first month is mostly testing. Judge us on months two and three.",
  },
  {
    q: "Is there a contract?",
    a: "No. Plans are month to month, and you can cancel before your next billing date.",
  },
  {
    q: "What do you need from me?",
    a: "Good photos of finished projects and quick approvals. On Basic, fast replies to the leads we send you. On Growth, open time in your calendar for the visits we book.",
  },
  {
    q: "Who creates the ads?",
    a: "We do. Our team writes and designs every ad from your project photos and videos. You approve before anything goes live.",
  },
  {
    q: "Who owns the accounts?",
    a: "You do. Your ad accounts, Google Business Profile and website stay in your name, even if you leave.",
  },
  {
    q: "Do I need a new website?",
    a: "Not to start. But if your current site is slow or hard to book from, the CAD $699 website add-on usually pays for itself quickly.",
  },
  {
    q: "Do you manage our Instagram?",
    a: "No. We focus on what books visits: Meta ads, Google Ads, your Google profile, your website and the booking itself. If you have someone posting for you, keep them.",
  },
];
