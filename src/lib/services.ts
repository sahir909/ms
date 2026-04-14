export type ServiceItem = {
  slug: string;
  title: string;
  short: string;
  hero: string;
  overview: string;
  outcomes: string[];
  includes: string[];
  process: string[];
  proof: string;
  faqs: { q: string; a: string }[];
};

export const services: ServiceItem[] = [
  {
    slug: "seo",
    title: "SEO",
    short: "Technical and content-led search growth.",
    hero: "Scale organic visibility with revenue-focused SEO execution.",
    overview: "Our SEO framework aligns technical health, topical authority, and conversion intent to compound qualified traffic.",
    outcomes: ["Higher non-branded rankings", "Qualified organic lead growth", "Sustainable cost-per-lead reduction"],
    includes: ["Technical audits", "Keyword maps", "On-page optimization", "Content planning", "Link authority strategy"],
    process: ["Opportunity audit", "Growth roadmap", "Execution sprints", "Monthly performance refinement"],
    proof: "Recent service brand: +312% organic sessions and +228% leads in 6 months.",
    faqs: [
      { q: "How quickly can SEO results appear?", a: "Initial movement often appears within 4-8 weeks; strong compounding typically builds over 3-6 months." },
      { q: "Do you handle technical and content SEO?", a: "Yes. We combine technical fixes with content strategy and conversion optimization." }
    ]
  },
  {
    slug: "local-seo",
    title: "Local SEO",
    short: "Google Business optimization and map-pack wins.",
    hero: "Dominate map-pack visibility and local commercial intent.",
    overview: "We optimize location relevance, authority signals, and profile quality to increase calls, form fills, and local trust.",
    outcomes: ["Higher map-pack positions", "Improved call volume", "Stronger local brand trust"],
    includes: ["Google Business optimization", "Local citation consistency", "Review strategy", "Location pages", "Local schema markup"],
    process: ["Local audit", "Profile optimization", "Signal building", "Ongoing reputation growth"],
    proof: "Contractor campaign: moved from outside top 10 to top 3 local map results in 10 weeks.",
    faqs: [
      { q: "Can you optimize multiple locations?", a: "Yes, we build scalable multi-location frameworks with local relevance controls." },
      { q: "Do reviews impact performance?", a: "Absolutely. Review velocity and quality are key trust and ranking inputs." }
    ]
  },
  {
    slug: "google-ads-management",
    title: "Google Ads Management",
    short: "High-intent campaigns with conversion-focused targeting.",
    hero: "Turn paid search into predictable, profitable lead generation.",
    overview: "Our ads management system combines intent mapping, bid strategy, and conversion architecture to improve ROAS and lead quality.",
    outcomes: ["Lower wasted ad spend", "Higher conversion rates", "Improved lead quality"],
    includes: ["Account restructuring", "Keyword intent segmentation", "Ad copy testing", "Landing-page alignment", "Weekly optimization loops"],
    process: ["Account audit", "Campaign architecture", "Testing velocity", "Scale winning segments"],
    proof: "Service account: +3.4x ROAS with 37% lower cost per qualified lead.",
    faqs: [
      { q: "Do you manage landing pages too?", a: "Yes, we align ads with conversion-focused page experiences." },
      { q: "Can you work with existing ad accounts?", a: "Yes, we can optimize existing setups or rebuild when needed." }
    ]
  },
  {
    slug: "website-design",
    title: "Website Design",
    short: "Fast, premium websites engineered for trust and conversions.",
    hero: "Build conversion-ready web experiences that sell your expertise.",
    overview: "We design modern, high-trust websites that support paid and organic acquisition with clear conversion pathways.",
    outcomes: ["Higher trust and credibility", "Improved conversion rate", "Faster page performance"],
    includes: ["UX strategy", "High-converting page layouts", "Responsive implementation", "Performance optimization", "Conversion CTA system"],
    process: ["Discovery", "Wireframe architecture", "Design and build", "Launch and CRO iteration"],
    proof: "Redesign project: +86% increase in lead conversion rate after launch.",
    faqs: [
      { q: "Is the website mobile-first?", a: "Yes, every layout is optimized for mobile conversion behavior first." },
      { q: "Can design support SEO and ads?", a: "Yes, we build pages that serve both ranking and paid traffic performance." }
    ]
  },
  {
    slug: "conversion-optimization",
    title: "Conversion Optimization",
    short: "Landing-page and funnel improvements based on behavior data.",
    hero: "Increase lead conversion from the traffic you already have.",
    overview: "Our CRO system identifies friction points and optimizes UX, messaging, and CTA hierarchy for higher revenue efficiency.",
    outcomes: ["Higher lead conversion", "Stronger lead quality", "Improved acquisition economics"],
    includes: ["Funnel diagnostics", "Heatmap-driven insights", "A/B testing roadmap", "Form and CTA optimization", "Message hierarchy refinement"],
    process: ["Behavior audit", "Hypothesis planning", "Testing cycles", "Performance scale-out"],
    proof: "B2B funnel: conversion rate improved from 2.4% to 5.7% in 9 weeks.",
    faqs: [
      { q: "Do you run A/B tests?", a: "Yes, prioritized tests are central to our conversion process." },
      { q: "Will this help paid traffic?", a: "Yes, CRO frequently reduces paid acquisition cost through better conversion efficiency." }
    ]
  },
  {
    slug: "technical-seo",
    title: "Technical SEO",
    short: "Indexing, speed, structure, and crawl efficiency upgrades.",
    hero: "Fix technical bottlenecks that suppress search growth.",
    overview: "We resolve crawling, indexing, performance, and architecture issues so search engines can trust and rank your pages efficiently.",
    outcomes: ["Improved crawl and index health", "Faster site performance", "Stronger ranking stability"],
    includes: ["Crawl diagnostics", "Core Web Vitals optimization", "Schema and structured data", "Internal linking architecture", "Indexation control"],
    process: ["Technical baseline", "Priority issue fixes", "Validation and QA", "Monitoring and hardening"],
    proof: "Large service site: indexed pages grew 44% and average ranking position improved significantly.",
    faqs: [
      { q: "Do technical fixes improve conversions too?", a: "Yes, speed and architecture improvements often increase conversion rate." },
      { q: "Can you work with dev teams?", a: "Yes, we provide dev-ready implementation priorities and QA support." }
    ]
  },
  {
    slug: "content-strategy",
    title: "Content Strategy",
    short: "Authority-building content systems aligned with buyer intent.",
    hero: "Build topic authority that drives qualified organic demand.",
    overview: "We map content to intent stages so your brand captures awareness, consideration, and purchase-ready traffic.",
    outcomes: ["Expanded topical authority", "Higher intent-matched traffic", "Better pipeline contribution from content"],
    includes: ["Topic cluster strategy", "Editorial roadmaps", "Content briefs", "On-page optimization standards", "Performance refresh cycles"],
    process: ["Intent mapping", "Editorial planning", "Publishing system", "Ranking and conversion optimization"],
    proof: "Niche B2B brand: content-led pipeline contribution increased 3x in two quarters.",
    faqs: [
      { q: "Is this only blog writing?", a: "No, it includes architecture, intent mapping, and conversion integration." },
      { q: "How do you measure content ROI?", a: "We track ranking growth, qualified traffic, and lead attribution." }
    ]
  },
  {
    slug: "full-service-marketing",
    title: "Full-Service Marketing",
    short: "Integrated paid + organic + conversion systems.",
    hero: "Unify SEO, paid media, and conversion into one growth engine.",
    overview: "We deliver integrated channel strategy and execution for companies that need coordinated growth, not siloed tactics.",
    outcomes: ["Consistent multi-channel growth", "Improved budget efficiency", "Unified revenue reporting"],
    includes: ["Growth strategy leadership", "SEO + Ads execution", "CRO and landing pages", "Analytics and attribution", "Scale planning"],
    process: ["Comprehensive audit", "Integrated roadmap", "Cross-channel execution", "Scale by performance signals"],
    proof: "Integrated client: 2.7x total qualified leads and stronger blended acquisition economics.",
    faqs: [
      { q: "Is this suitable for scaling teams?", a: "Yes, this model is ideal for teams needing coordinated rapid growth." },
      { q: "Do we get one reporting view?", a: "Yes, we unify reporting across channels into one actionable dashboard." }
    ]
  }
];

export const serviceSlugMap = Object.fromEntries(services.map((service) => [service.title, service.slug]));
