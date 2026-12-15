import type { IconName } from "@/components/site/ui";

export type Service = {
  slug: string;
  name: string;
  /** One line for the nav dropdown and cards */
  short: string;
  icon: IconName;
  /** Which plan includes it, and the price line shown on the page */
  plan: string;
  price: string;
  /** H1 split so one word can be set in the serif italic */
  title: [string, string, string];
  lead: string;
  deliverables: { title: string; body: string }[];
  steps: { title: string; body: string }[];
  faqs: { q: string; a: string }[];
};

export const services: Service[] = [
  {
    slug: "google-business-profile",
    name: "Google Business Profile",
    short: "Show up when homeowners search near you",
    icon: "pin",
    plan: "Included in Basic and Growth",
    price: "From CAD $1,499/month",
    title: ["Get found when homeowners search ", "near me", "."],
    lead: "Most renovation searches end on Google Maps. We set up your Business Profile properly and keep it active, so the people searching for a kitchen, bathroom or full renovation in your area find you first and trust what they see.",
    deliverables: [
      {
        title: "Full profile setup or cleanup",
        body: "Categories, services, service areas, hours and description written for how homeowners actually search.",
      },
      {
        title: "Project photos",
        body: "Your finished work added regularly, so the profile looks as busy as you are.",
      },
      {
        title: "Weekly posts",
        body: "Project reveals, offers and updates that keep the profile fresh in Google's eyes.",
      },
      {
        title: "Review requests and replies",
        body: "A simple way to ask happy clients for reviews, and a reply to every review that comes in.",
      },
      {
        title: "Service-area setup",
        body: "Work from home or a workshop? We set you up as a service-area business, so your address stays private.",
      },
      {
        title: "Monthly insights",
        body: "Calls, direction requests and website clicks from your profile, in plain numbers.",
      },
    ],
    steps: [
      { title: "Audit", body: "We check what exists, who owns it and what's holding it back." },
      { title: "Set up", body: "We claim or fix the profile and get it verified in your name." },
      { title: "Keep it active", body: "Posts, photos and review replies, every week." },
      { title: "Report", body: "A monthly look at what the profile brought in." },
    ],
    faqs: [
      {
        q: "Do I need a shopfront for this to work?",
        a: "No. Most renovation and design businesses run as service-area businesses. Your address is hidden and you show up across the areas you serve.",
      },
      {
        q: "What if I already have a profile?",
        a: "We take it over and clean it up. If someone else set it up, we help you get ownership back so it stays in your name.",
      },
      {
        q: "How long before it brings in calls?",
        a: "Visibility builds over weeks, not days. Regular posts, photos and reviews are what move it, which is why we keep it active every week.",
      },
    ],
  },
  {
    slug: "paid-social",
    name: "Paid social",
    short: "Meta ads that bring booked consultations",
    icon: "send",
    plan: "Included in Basic and Growth",
    price: "From CAD $1,499/month, ad spend separate",
    title: ["Ads that fill your calendar with ", "qualified", " consultations."],
    lead: "We run Meta ads on Facebook and Instagram that put your finished projects in front of homeowners in your service area, then judge every campaign on one thing: consultations booked with people who can afford your work.",
    deliverables: [
      {
        title: "Strategy and targeting",
        body: "Your service area, price range and the projects you want more of, built into every campaign.",
      },
      {
        title: "Ad creative from your work",
        body: "Statics, carousels and short video edits made from your project photos and footage.",
      },
      {
        title: "Lead qualification",
        body: "Traffic goes where it converts best, with questions that filter out price-shoppers before they reach you.",
      },
      {
        title: "Tracking that tells the truth",
        body: "Pixel and conversion tracking set up so we can see which ads turn into booked calls, not just clicks.",
      },
      {
        title: "Weekly optimization",
        body: "We cut what isn't working and push budget into what is, every week.",
      },
      {
        title: "Monthly report",
        body: "Cost per lead, consultations booked and what we're changing next.",
      },
    ],
    steps: [
      { title: "Plan", body: "We agree on service area, budget and the projects to push." },
      { title: "Build", body: "Ad account, tracking, audiences and the first round of creative." },
      { title: "Launch and test", body: "The first month finds the angles and audiences that work." },
      { title: "Scale", body: "Budget moves into the winners, and new creative keeps it fresh." },
    ],
    faqs: [
      {
        q: "Is ad spend included?",
        a: "No. You pay Meta directly from your own ad account. We recommend starting at CAD $1,000/month or more.",
      },
      {
        q: "Do you use instant forms?",
        a: "Only when they make sense. Instant forms bring cheap leads that rarely book, so we usually send traffic to a page with a short qualifying form instead.",
      },
      {
        q: "Who owns the ad account?",
        a: "You do. Everything runs in your account, and it stays yours if you leave.",
      },
    ],
  },
  {
    slug: "google-ads",
    name: "Google Ads",
    short: "Top of Google when homeowners search for the work",
    icon: "search",
    plan: "Included in Growth",
    price: "CAD $2,499/month with Growth, ad spend separate",
    title: ["Be the first name homeowners see when they ", "search", "."],
    lead: "Someone typing \"kitchen renovation contractor\" and their city is ready to talk to someone. We run Google search campaigns for the projects you want more of, in the areas you serve, and judge every keyword on visits booked, not clicks.",
    deliverables: [
      {
        title: "Keyword research",
        body: "The searches homeowners in your area actually use for the projects you want, and the ones to keep out.",
      },
      {
        title: "Campaigns by service",
        body: "A basement search sees a basement ad and lands on a basement page, so the click turns into a booking.",
      },
      {
        title: "Ad copy that filters",
        body: "Written to turn away bargain hunters and DIY searches before they cost you a click.",
      },
      {
        title: "Negative keywords",
        body: "A growing list of searches you never pay for, like jobs, DIY and cheap repairs.",
      },
      {
        title: "Call and booking tracking",
        body: "Every call and booking from an ad is tracked, so we know which keywords bring real projects.",
      },
      {
        title: "Weekly management",
        body: "Bids, budgets and search terms reviewed every week, with money moved to what books visits.",
      },
    ],
    steps: [
      { title: "Research", body: "We map the searches for your services and service area, and what they cost." },
      { title: "Build", body: "Campaigns, ads and tracking set up in a Google Ads account in your name." },
      { title: "Launch", body: "Ads go live with a budget we agree, aimed at the work you want most." },
      { title: "Refine", body: "Weekly cuts to wasted searches and more budget behind what books." },
    ],
    faqs: [
      {
        q: "Is ad spend included?",
        a: "No. You pay Google directly from your own Google Ads account. The right budget depends on your area and services, and we'll recommend a starting figure on the first call.",
      },
      {
        q: "Google Ads or Meta ads?",
        a: "They do different jobs. Google catches people already searching. Meta reaches homeowners before they search. On Growth we run both and move budget to whichever books more visits.",
      },
      {
        q: "Who owns the Google Ads account?",
        a: "You do. Everything runs in your account, and it stays yours if you leave.",
      },
    ],
  },
  {
    slug: "appointment-setting",
    name: "Appointment setting",
    short: "We contact every lead and book the visit",
    icon: "calendar",
    plan: "Included in Growth",
    price: "CAD $2,499/month with Growth",
    title: ["We call every lead and ", "book", " the visit for you."],
    lead: "Most leads go cold because nobody gets back to them fast enough. On Growth, our team contacts every new lead, asks your qualifying questions and books the site visit or consultation straight into your calendar. You just show up.",
    deliverables: [
      {
        title: "Fast first contact",
        body: "New leads are called and texted quickly, while they're still thinking about the project.",
      },
      {
        title: "Your qualifying questions",
        body: "We agree the questions with you, like project type, timing, area and budget range, and ask every lead the same way.",
      },
      {
        title: "Booked into your calendar",
        body: "Visits go straight into your calendar at times you've opened, with the address and project notes attached.",
      },
      {
        title: "Confirmations and reminders",
        body: "Every booking is confirmed, with a reminder before the visit to cut no-shows.",
      },
      {
        title: "Follow-up that doesn't give up",
        body: "Leads who don't answer get a planned run of calls, texts and emails, within Canada's anti-spam rules.",
      },
      {
        title: "A clear lead log",
        body: "Every lead's status in one place: contacted, booked, or not a fit, and why.",
      },
    ],
    steps: [
      { title: "Agree", body: "Your questions, service area, availability and what makes a lead a good fit." },
      { title: "Contact", body: "We reach every new lead quickly by phone and text." },
      { title: "Book", body: "Qualified homeowners are booked into your calendar and reminded before the visit." },
      { title: "Report", body: "You see every lead's outcome, and we adjust the ads to bring more of the right ones." },
    ],
    faqs: [
      {
        q: "Who will my leads speak to?",
        a: "A member of our team who books on your behalf, using a script we agree with you first.",
      },
      {
        q: "What if a lead isn't a fit?",
        a: "We tell them politely and log why, so you can see the pattern and we can adjust the ads.",
      },
      {
        q: "Do I still talk to leads?",
        a: "At the visit. You get the project notes before you arrive. If you'd rather speak to certain leads first, we flag them to you instead.",
      },
      {
        q: "Is it included in Basic?",
        a: "No. On Basic we send you every lead the moment it comes in and you book the visits. Appointment setting is part of Growth.",
      },
    ],
  },
  {
    slug: "websites",
    name: "Websites and local SEO",
    short: "A site built to book calls, kept fast and found",
    icon: "browser",
    plan: "Add-on to any plan",
    price: "CAD $699 build, then CAD $149/month care and local SEO",
    title: ["A website built to ", "book", " calls, not just look good."],
    lead: "Your ads and Google profile all point somewhere. We build a fast portfolio site with one job, getting the right visitor to book a consultation, then keep it updated and visible in local search.",
    deliverables: [
      {
        title: "Portfolio that sells",
        body: "Your best projects up front, presented the way homeowners judge a designer or contractor.",
      },
      {
        title: "Service and area pages",
        body: "A page for each service and the areas you cover, so you show up for the searches that matter.",
      },
      {
        title: "Booking flow",
        body: "A clear path from first visit to booked consultation, with qualifying questions built in.",
      },
      {
        title: "Fast on every phone",
        body: "Most visitors arrive on mobile from an ad or a map search. The site is built for that first.",
      },
      {
        title: "Local SEO",
        body: "On-page optimization, Search Console setup and monthly improvements for local searches.",
      },
      {
        title: "Care every month",
        body: "Updates, backups, new projects added and fixes handled, so the site never goes stale.",
      },
    ],
    steps: [
      { title: "Plan", body: "Pages, projects and the booking path, agreed up front." },
      { title: "Build", body: "Design and build in your brand, with your real projects." },
      { title: "Launch", body: "Tracking, Search Console and your Google profile all connected." },
      { title: "Care", body: "Monthly updates and local SEO with the care add-on." },
    ],
    faqs: [
      {
        q: "Do I have to take both the build and the care plan?",
        a: "No. The build is a one-time CAD $699. The CAD $149/month care and local SEO plan is optional, though it's what keeps the site current and climbing in search.",
      },
      {
        q: "Will the website be mine?",
        a: "Yes. The domain and the site are in your name.",
      },
      {
        q: "Can you work with my existing website?",
        a: "Often, yes. If your current site is slow or hard to book from, we'll tell you honestly whether fixing or rebuilding makes more sense.",
      },
    ],
  },
];

export function getService(slug: string) {
  return services.find((s) => s.slug === slug) ?? null;
}
