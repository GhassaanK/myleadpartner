// Homepage content. Numbers marked PLACEHOLDER are not real yet: replace before launch.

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
  icon: "pin" | "send" | "camera" | "browser";
  title: string;
  tag?: { label: string; tone: "mint" | "neutral" };
  body: string;
};

export const systemParts: SystemPart[] = [
  {
    icon: "pin",
    title: "Google Business Profile",
    body: 'Where homeowners find you when they search "kitchen renovation near me." We set it up properly, post weekly, add project photos and manage your reviews.',
  },
  {
    icon: "send",
    title: "Paid social",
    body: "Meta ads that put your finished projects in front of homeowners in your service area. We write, design, launch and adjust them every week.",
  },
  {
    icon: "camera",
    title: "Organic social",
    tag: { label: "Growth", tone: "mint" },
    body: "Instagram and Facebook kept active with project reveals, before-and-afters and process content. Someone who sees your ad then finds a business that's clearly busy.",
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
    body: "We build or fix your Google Business Profile, ad account, tracking and social handles, plus your website if you add it.",
  },
  {
    when: "Week 3",
    title: "Launch",
    body: "First campaigns go live and the content calendar starts.",
  },
  {
    when: "Every month after",
    title: "Report and review",
    body: "Consultations booked, cost per lead and what we're changing next, followed by a review call.",
  },
];

// PLACEHOLDER stats
export const steedArtStats = [
  { value: "40x", label: "gross profit on ad spend" },
  { value: "55", label: "highly interested visits booked" },
  { value: "5", label: "high-ticket projects closed" },
];

export const steedArtQuote = {
  text: "I never would have thought a simple commitment could lead to so many clients and such high-quality leads. Their team is amazingly good at what they do and knows how to do it well. They know the market and navigate the strategy so well that it’s hard to keep up with how fast they move.",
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
    blurb: "For firms that want a steady flow of consultation requests.",
    featured: false,
    features: [
      "Meta ads strategy, creative and weekly management",
      "Google Business Profile setup and ongoing management",
      "Ad account, pixel and conversion tracking setup",
      "Monthly report and review call",
    ],
  },
  {
    name: "Growth",
    price: "$1,999",
    blurb: "For firms that want to be the name homeowners recognize in their area.",
    featured: true,
    features: ["Everything in Basic", "Organic Instagram and Facebook management"],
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
      label: "Covers ads, Google profile, social and website",
      cells: ["Yes", "Usually one channel", "Often, as separate packages", "One person stretched across all"],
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
  "Can reply to a new enquiry within a day",
  "Can put at least CAD $1,000/month into ads",
];

export const notFit = [
  "Want the cheapest possible leads and don't mind if they never book",
  "Have no completed projects to show yet",
  "Want a one-off campaign rather than a partner who's there every month",
];

export const faqs = [
  {
    q: "Is ad spend included in the plan?",
    a: "No. You pay Meta directly from your own ad account, so you always see exactly where the money goes. We recommend starting at CAD $1,000/month or more.",
  },
  {
    q: "Is there a contract?",
    a: "No. Plans are month to month, and you can cancel before your next billing date.",
  },
  {
    q: "How soon will I see results?",
    a: "Setup takes about two weeks and campaigns go live in week three. The first month is mostly testing. Judge us on months two and three.",
  },
  {
    q: "Who owns the accounts?",
    a: "You do. Your ad account, Google Business Profile, social handles and website stay in your name, even if you leave.",
  },
  {
    q: "Who creates the ads and posts?",
    a: "We do. Our team writes and designs everything from your project photos and videos. You approve before anything goes live.",
  },
  {
    q: "What do you need from me?",
    a: "Good photos of finished projects, quick approvals, and fast replies to the leads we send you.",
  },
  {
    q: "Do I need a new website?",
    a: "Not to start. But if your current site is slow or hard to book from, the CAD $699 website add-on usually pays for itself quickly.",
  },
  {
    q: "I already have someone doing my social media. Can I still work with you?",
    a: "Yes. Take the Basic plan for ads and your Google profile, and keep your current person on organic.",
  },
];
