import type { CaseStudy } from "@/lib/case-studies";

/**
 * Starter case studies, shown only while the Firebase "caseStudies" collection is empty or not
 * connected. Add real ones in the admin and these disappear automatically.
 * Steed Art and Ottoman Estate are real.
 * Horizon Events was left out until their live site (horizonevents.pk) has its real content.
 * Furniture Trade Show was removed.
 */
export const fallbackResults: CaseStudy[] = [
  {
    id: "steed-art",
    slug: "steed-art",
    title: "From referrals only to 5 signed projects in four months",
    client: "Steed Art",
    category: "Interior design and renovation",
    summary:
      "Steed Art had never marketed itself. We built their ad accounts, socials, Google Business Profile, website and lead pipeline, then tested offers until one booked site visits from nearly half its leads.",
    headlineMetric: "40x",
    metricLabel: "gross profit on ad spend",
    highlightMetrics: [
      { value: "40x", label: "gross profit on ad spend" },
      { value: "5", label: "high-ticket projects closed" },
      { value: "55", label: "highly interested visits booked" },
      { value: "45%", label: "booking rate on the winning offer" },
    ],
    duration: "Ongoing since August 2026",
    services: ["Paid social", "Organic social", "Google Business Profile", "Website", "Lead pipeline"],
    tags: ["Interior design", "Turnkey renovation"],
    publishedAt: "2026-12-11T00:00:00.000Z",
    coverImagePath: "https://res.cloudinary.com/jtuehjzg/image/upload/v1793971465/steedart/portfolio/gerrys-visa-office-karachi/seqjpvren3jl7lahdllk.webp",
    galleryImages: ["https://res.cloudinary.com/jtuehjzg/image/upload/v1793971462/steedart/portfolio/gerrys-visa-office-karachi/mplue2bl0i595d4xceck.webp", "https://res.cloudinary.com/jtuehjzg/image/upload/v1794316490/steedart/projects/interiors/ndpjopo1hyavdiwieo5y.webp", "https://res.cloudinary.com/jtuehjzg/image/upload/v1794316492/steedart/projects/interiors/wm5x1qdinipkdrjd4xel.webp", "https://res.cloudinary.com/jtuehjzg/image/upload/v1794316493/steedart/projects/interiors/xxoaoacqeha3uoa3e1xy.webp"],
    content: `
<h2>The starting point</h2>
<p>Steed Art is an interior design and turnkey renovation firm that had never done any marketing. Every project came through referrals. There were no ad accounts, no active social pages, no Google Business Profile, and no record of where clients came from.</p>
<h2>What we set up</h2>
<ul>
<li>Ad accounts with tracking, so every lead can be traced back to the ad that brought it in</li>
<li>Instagram and Facebook pages that show the work</li>
<li>A Google Business Profile</li>
<li>A website built to turn visitors into enquiries</li>
<li>A lead pipeline that follows every lead from first message to signed project</li>
</ul>
<h2>Offer one: kitchen renovation</h2>
<p>We started with a low-cost, low-commitment offer: kitchen renovations, through Meta instant forms. Leads came in fast and cheap. 326 leads turned into 15 booked site visits and 2 signed projects.</p>
<p>It worked, but only 1 lead in 22 booked a visit, and the team spent most of its time chasing people who weren't ready.</p>
<h2>Offer two: office renovation</h2>
<p>Next we tested a higher-value offer for offices and commercial spaces, using video ads with the team on camera and a finished office project. Each lead cost more and far fewer came in. But 40 of the 89 booked a site visit, and 3 signed.</p>
<p>Those three projects are worth more than three times the two kitchen projects combined. The office offer is now the main one.</p>
<h2>The result</h2>
<p>In four months, Steed Art went from referrals only to 55 booked site visits and 5 signed projects. At their margins, the gross profit is about 40 times what they spent on ads.</p>
<blockquote>&ldquo;I never would have thought a simple commitment could lead to so many clients and such high-quality leads. Their team is amazingly good at what they do and knows how to do it well. They know the market and navigate the strategy so well that it&rsquo;s hard to keep up with how fast they move.&rdquo;</blockquote>
<p><strong>Mohtashim Ahmed Khilji</strong>, Founder, Steed Art</p>
`,
  },
  {
    id: "ottoman-estate",
    slug: "ottoman-estate",
    title: "From a broken website to 4x more clicks from Google",
    client: "Ottoman Estate",
    category: "Real estate and citizenship by investment",
    summary:
      "Ottoman Estate has helped international investors buy property in T\u00fcrkiye since 1990, but its website was broken and its Google profile was marked permanently closed. We rebuilt the site from scratch and now run their SEO, social media and Google Business Profile.",
    headlineMetric: "4x",
    metricLabel: "more monthly clicks from Google",
    highlightMetrics: [
      { value: "4x", label: "more monthly clicks from Google" },
      { value: "3x", label: "more keywords sending traffic" },
      { value: "100", label: "organic followers in 30 days" },
      { value: "2", label: "website enquiries this month, up from zero" },
    ],
    duration: "Ongoing since November 2026",
    services: ["Website", "SEO", "Organic social", "Google Business Profile"],
    tags: ["Real estate", "Website and SEO"],
    publishedAt: "2026-12-11T00:00:00.000Z",
    coverImagePath: "/images/results/ottoman-estate.webp",
    galleryImages: [],
    content: `
<h2>The starting point</h2>
<p>Ottoman Estate sells property in T&uuml;rkiye to international investors, many of them buying to qualify for Turkish citizenship. These buyers research for weeks before they ever make contact.</p>
<p>What they found online was working against the firm. The website had broken pages, weak copy and no clear way to enquire. It had never produced a single enquiry. Worse, their Google Business Profile was marked as permanently closed, telling anyone who searched for them that the business no longer existed.</p>
<h2>What we did</h2>
<ul>
<li><strong>Website:</strong> rebuilt from scratch, every page and all the copy, with clear paths into properties, the citizenship process and buyer guides, and a consultation offer on every page.</li>
<li><strong>Google Business Profile:</strong> got the profile restored, so the firm shows up as open and ranks for its search terms again.</li>
<li><strong>SEO:</strong> building pages around what buyers actually search, to compete with the biggest names in Turkish property.</li>
<li><strong>Social media:</strong> reorganised the Instagram grid and took over the posting.</li>
</ul>
<h2>The result</h2>
<p>Over the three months before this one, Google sent the site 120 clicks in total, from 4 keywords. This month alone it sent 170, from 12 keywords.</p>
<p>The site has brought in its first 2 enquiries, after producing none before. The Instagram account gained 100 followers in 30 days without any paid promotion. And the Google profile is back, showing the firm as open.</p>
<blockquote>&ldquo;The team is easy to work with, understands our needs and is open to suggestions. They strategise well, and they lead and take ownership of the results and the direction.&rdquo;</blockquote>
<p><strong>Dr Muhammad Ali Shahzad</strong>, Founder, Ottoman Estate</p>
`,
  },

];
