// EDIT ME: all copy, links and photo paths live here.
export const site = {
  name: "Chika Enudi",
  photos: { hero: "/photos/hero.jpg", about: "/photos/about.jpeg" },
  cv: "/cv/Chika-Enudi-CV.pdf" as string, // e.g. "/cv/Chika-Enudi-CV.pdf" (drop the file in public/cv)
  links: { email: "chika.enudi@gmail.com", linkedin: "https://www.linkedin.com/in/chika-enudi/", github: "" } as Record<string, string>, // empty = hidden
};
export type Project = {
  slug: string; title: string; kicker: string; color: string; preview: string;
  problem: string; role: string; decisions: string[]; shipped: string[];
  outcomes: { label: string; value: string }[]; // verified only
  tools?: { intro: string; items: { name: string; text: string; points: string[] }[] }; // internal tools behind the product
  sourceNotes: string[]; // NEVER rendered. Park unconfirmed details here.
};
export const timeline = [
  { org: "Wakanow", role: "Senior Product Manager", dates: "Aug 2026 to present", where: "Lagos · Hybrid", note: "Discovery across the Wakanow Group ecosystem (Wakanow, Kalabash, Onburd, Nairabox) and the Visa Portal journey.", now: true },
  { org: "Accelerate Plus", role: "Head of Product", dates: "Apr 2024 to Sep 2025", where: "Lagos · Hybrid", note: "0-to-1 streaming platform across web, mobile and smart TV. 90K+ downloads, +15% renewal MRR, +25% watch time." },
  { org: "Moove", role: "Senior Product Manager", dates: "Dec 2021 to Sep 2023", where: "Dubai · Remote", note: "M360 ops platform across 13 markets and ~10K drivers. +15-25% driver productivity, -50% manual errors." },
  { org: "Jumia", role: "Product Manager", dates: "Oct 2018 to Nov 2021", where: "Lagos", note: "E-commerce at 5M+ SKUs and up to 50K orders a day. Online returns, unified messaging, Jumia Prime (3.1M subscribers)." },
  { org: "Jumia", role: "Operations Associate", dates: "Mar 2015 to Oct 2018", where: "Lagos", note: "Vendor operations, returns and cancellation SLAs. Where I learned how the back office really works." },
  { org: "Ringier NG", role: "Account Developer", dates: "Oct 2014 to Feb 2015", where: "Lagos", note: "Onboarded merchants and trained them on platform tools." },
];
export const summary = "Product leader with 8+ years building and scaling consumer and enterprise platforms in e-commerce, marketplaces, mobility-fintech and media. I'm known for shipping operational automation that moves real numbers.";
export const toolbox: { group: string; items: string[] }[] = [
  { group: "Product", items: ["Product strategy", "Discovery", "Roadmaps", "0-to-1", "Go-to-market", "A/B testing", "User research", "DAU/MAU analysis"] },
  { group: "Technical", items: ["APIs", "Microservices", "Data pipelines", "SQL / T-SQL", "System integration", "LLMs & AI agents", "AI governance", "HTML / CSS"] },
  { group: "Domain", items: ["E-commerce", "Marketplaces", "Supply chain", "B2B SaaS", "Streaming & DRM", "Access control", "Data migration"] },
  { group: "Tools", items: ["Jira", "Confluence", "Miro", "Power BI", "QuickSight", "Freshworks", "DataDog", "Claude", "Cursor"] },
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
export const stats = [["8+ yrs","as a product manager"],["13","markets on Moove M360"],["90K+","Accelerate Plus downloads"],["3.1M","Jumia Prime subscribers"]];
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
    outcomes: [{ label: "App downloads in early release", value: "90K+" }, { label: "Renewal MRR, after the monetisation and pricing work", value: "+15%" }, { label: "Monthly churn, after onboarding and renewal redesign", value: "-3 to -6 pts" }, { label: "Average watch time, after recommendations and tagging", value: "+25%" }, { label: "Buffering rates, roughly", value: "-40%" }, { label: "Development costs saved", value: "$25,000" }],
    tools: { intro: "Viewers only see the apps. Behind them, I owned the internal tools that kept the catalogue fresh and told us what was working.",
      items: [
        { name: "Admin portal", text: "Where my team added content and scheduled when it went live, without waiting on engineering.",
          points: ["Add titles, episodes, artwork and metadata", "Schedule releases ahead of time", "Set how each title is sold: subscription, ads or pay-per-view", "Control where each title can be watched, to meet licensing terms"] },
        { name: "Analytics dashboards", text: "The numbers we used to decide what to fix, what to promote and what to price differently.",
          points: ["Viewing and watch time", "Subscriptions, renewals and churn", "Playback quality, such as buffering", "Content performance, to guide what we promoted"] },
      ] },
    sourceNotes: ["Admin portal and analytics bullets are drafted from Chika's description. Confirm the features and add real screenshots to public/accelerate/.", "Platforms Chika listed (8 items, hero says seven): Android, iOS, Chrome TV, Apple TV, LG webOS, Samsung Tizen, web, Amazon Fire TV. Confirm the count, then publish the list."] },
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
