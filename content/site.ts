// EDIT ME: all copy, links and photo paths live here.
export const site = {
  name: "Chika Enudi",
  photos: { hero: "/photos/hero.png", about: "/photos/about.jpeg" },
  cv: "/cv/Chika-Enudi-CV.pdf" as string, // e.g. "/cv/Chika-Enudi-CV.pdf" (drop the file in public/cv)
  links: { email: "chika.enudi@gmail.com", linkedin: "https://www.linkedin.com/in/chika-enudi/", github: "" } as Record<string, string>, // empty = hidden
};
export type Project = {
  slug: string; title: string; kicker: string; color: string; preview: string;
  problem: string; role: string; decisions: string[]; shipped: string[];
  outcomes: { label: string; value: string }[]; // verified only
  sourceNotes: string[]; // NEVER rendered. Park unconfirmed details here.
};
export const timeline = [
  { org: "Wakanow", role: "Senior Product Manager", dates: "Aug 2026 to present" },
  { org: "Accelerate Plus", role: "Head of Product", dates: "Apr 2024 to Sep 2025" },
  { org: "Moove", role: "Senior Product Manager", dates: "Dec 2021 to Sep 2023" },
  { org: "Jumia", role: "Product Manager, earlier Operations Associate", dates: "Mar 2015 to Nov 2021" },
];
export const certs = [
  "Oracle: Cloud Infrastructure AI Foundation, 2025",
  "Google Cloud / Pendo / Mind the Product: AI for Product Management, 2025",
  "Product School: AI Micro-Certification, 2025",
  "London School of Business Administration: Leadership Fundamentals, 2024",
  "API Academy: API Product Manager, 2024",
  "Google: Project Management, 2022",
  "Product School: Product Management, 2021",
  "Microsoft: Data Analysis and Visualisation, Transact-SQL, 2019",
];
export const stats = [["13 yrs","working, 8 as a PM"],["13","markets on Moove M360"],["90K+","Accelerate Plus downloads"],["50K","orders a day at Jumia"]];
export const skills = [
  { skill: "0-to-1 and multi-device launches", proof: "Accelerate Plus: web, mobile and TV, including DRM, geo-blocking and hybrid SVOD/AVOD/TVOD pricing in NGN and USD." },
  { skill: "Operations visibility and data", proof: "Moove M360: trip tracking, supply-hour visibility and real-time dashboards across 13 markets." },
  { skill: "Customer self-service", proof: "Jumia: a self-serve online returns platform for an operation handling up to 50K orders a day." },
  { skill: "Discovery and cross-platform thinking", proof: "Wakanow: mapping the visa journey and looking for cross-selling across the group ecosystem." },
];
export const projects: Project[] = [
  { slug: "accelerate-plus", title: "Accelerate Plus", kicker: "Streaming, zero to launch", color: "var(--cobalt)",
    preview: "I led the department that took a streaming platform from zero to launch across web, mobile and TV.",
    problem: "Accelerate Group needed a streaming product that worked on web, mobile and TV, took payments in naira and US dollars, and supported more than one way to earn, while meeting content licensing requirements.",
    role: "Head of Product, Apr 2024 to Sep 2025. I led the Accelerate Plus department and owned the product lifecycle from architecture to go-to-market.",
    decisions: ["Launch across web, mobile and smart TV so viewers can move between devices.", "Ship a hybrid subscription, ad-supported and pay-per-view model with geo-based pricing in NGN and USD.", "Build DRM, geo-blocking and access control so premium content deals could close.", "Redesign onboarding and renewal workflows, and use analytics dashboards to shorten decision cycles from weeks to days.", "Manage vendor selection, scope and delivery planning to protect the launch date and budget."],
    shipped: ["A streaming platform live across web, mobile and TV.", "A hybrid SVOD/AVOD/TVOD monetisation model.", "ML-powered content recommendations and automated tagging.", "Adaptive bitrate and delivery optimisations."],
    outcomes: [{ label: "App downloads in early release", value: "90K+" }, { label: "Renewal MRR, after the monetisation and pricing work", value: "+15%" }, { label: "Monthly churn, after onboarding and renewal redesign", value: "-3 to -6 pts" }, { label: "Average watch time, after recommendations and tagging", value: "+25%" }, { label: "Buffering rates", value: "~-40%" }, { label: "Development costs saved", value: "$25,000" }],
    sourceNotes: ["Platforms Chika listed (8 items, hero says seven): Android, iOS, Chrome TV, Apple TV, LG webOS, Samsung Tizen, web, Amazon Fire TV. Confirm the count, then publish the list."] },
  { slug: "moove-m360", title: "Moove M360", kicker: "Driver productivity, in one view", color: "var(--lime)",
    preview: "I led a revamp of the operations platform used to monitor driver productivity across 13 markets.",
    problem: "Operations teams across 13 markets and about 10,000 drivers needed clearer visibility of trips, supply hours, performance and driver location, and relied on manual, spreadsheet-based work.",
    role: "Senior Product Manager, Dec 2021 to Sep 2023. I led a 9-person cross-functional squad revamping the M360 operations platform.",
    decisions: ["Prioritise the issues operations teams reported, then improve trip tracking, supply-hour visibility and performance insights.", "Replace spreadsheet-dependent workflows with automation and data pipelines.", "Give leadership real-time dashboards for fleet performance, financial metrics and driver location."],
    shipped: ["A revamped M360 with enhanced trip tracking, supply-hour visibility and performance insights.", "Real-time dashboards for fleet, finance and driver location."],
    outcomes: [{ label: "Reported issues resolved", value: "82%" }, { label: "Driver productivity across ~10,000 drivers", value: "+15-25%" }, { label: "Manual operations and finance errors, after automation", value: "-50%+" }, { label: "Investor and leadership reporting cycles", value: "Weeks to days" }],
    sourceNotes: [] },
  { slug: "jumia-online-returns", title: "Jumia Online Returns", kicker: "Customer self-service", color: "var(--coral)",
    preview: "I launched a self-serve online returns platform that took pressure off Jumia's support teams.",
    problem: "Returns depended on customers contacting support, in an operation handling up to 50K orders a day. That was slow for customers and heavy for support.",
    role: "Product Manager, Oct 2018 to Nov 2021. I led the product for Jumia Nigeria's e-commerce platform, including the returns launch.",
    decisions: ["Let customers start a return from their order details.", "Collect what support would otherwise have to ask for, so requests arrive complete."],
    shipped: ["A self-serve online returns platform across Nigeria's e-commerce operations."],
    outcomes: [{ label: "Customer support team productivity", value: "+20%" }, { label: "Inbound call volume", value: "Reduced" }],
    sourceNotes: ["Add the call-volume reduction figure if you have it."] },
];
