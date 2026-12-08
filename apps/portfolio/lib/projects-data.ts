import type { CaseStudy, Category } from "@/types/project";

/** Canonical filter order. A category only shows as a chip when a project uses it. */
export const CATEGORIES: Category[] = [
  "Enterprise SaaS",
  "AI Products",
  "Design Systems",
  "Mobile",
  "Community & Non-profit",
];

/**
 * Screenshots live in one folder per case study, named after its slug:
 * /public/images/case-studies/<slug>/. Add a new study by adding a const here.
 */
const img = (slug: string) => `/images/case-studies/${slug}`;

const EXTRACTLY = img("extractly-document-ai");
const MAYBAHABA = img("maybahaba-flood-reports");
const HOR = img("house-of-retrievers-ph");
const HOR_APP = img("house-of-retrievers-ph-app");
const AUTOSWEEP = img("autosweep-companion-app");
const SWIRL = img("coffee-bean-swirl-rewards");
const EPORTAL = img("e-portal-employee-portal");
const GMAPS_TOLLS = img("google-maps-ph-tolls");

/** Full-screen and embed links that open the Swirl Rewards Figma prototype on a given start screen. */
const swirlProto = (nodeId: string) => {
  const base = "xm0dwqcjj0cXG9RToRlN2q/Coffee-Bean-Swirl-Rewards";
  const node = `node-id=${nodeId.replace(":", "-")}&starting-point-node-id=${encodeURIComponent(nodeId)}&content-scaling=fixed`;
  return {
    url: `https://www.figma.com/proto/${base}?${node}&scaling=scale-down`,
    embedUrl: `https://embed.figma.com/proto/${base}?${node}&scaling=scale-down-width&hide-ui=1&embed-host=share`,
  };
};

/**
 * LIVE projects — everything exported as `caseStudies` renders on the home grid,
 * the /case-studies filter, and its own /case-studies/[slug] page.
 *
 * COPY RULES (the template constrains length, so respect these):
 * - `summary` renders on a card and as the case-study intro. Keep it under 25 words.
 * - `featured: true` puts the project on the home page as a work band (keep it to three);
 *   it then needs `band`, and `band.highlight` may only restate a fact the study itself makes.
 * - `contribution` is first-person "What I did" bullets. Omit it rather than guess.
 * - `problem` is an array — each string is its own paragraph. Aim 3 x ~35 words.
 * - `process[].body`, `solution.body` and `outcome.summary` each render as ONE
 *   paragraph and cannot be broken up. Cap them at ~60 words or the page turns
 *   into a wall. Prefer short sentences; one idea each.
 */
export const caseStudies: CaseStudy[] = [
  {
    slug: "autosweep-companion-app",
    title: "Autosweep — Toll App Redesign",
    role: "Product Designer & UX Researcher (independent case study)",
    timeframe: "2026",
    category: "Mobile",
    tools: ["Figma", "Heuristic audit", "Design tokens", "Prototyping"],
    platforms: ["iOS", "Responsive web"],
    summary:
      "An independent UX audit and redesign of the Autosweep toll app that puts the balance, charges and reloads on the first screen.",
    coverLabel: "Redesigned Autosweep Home — balance-first vehicle card, sticker status, reload, recent activity",
    coverAspect: "portrait",
    cover: `${AUTOSWEEP}/home-light.png`,
    coverDark: `${AUTOSWEEP}/home.png`,
    prototypeUrl: "https://www.figma.com/proto/jHxCDpgzI3anYdo2WPsUZH/MT-Case-Study-Autosweep?node-id=1-2&t=Als0dUsa4y9nIk5P-1",
    tone: 0,
    featured: true,
    tint: "green",
    band: {
      media: "phones",
      images: [
        { src: `${AUTOSWEEP}/before-home.png`, label: "The original Autosweep Home screen, with no balance shown", tag: "Before" },
        { src: `${AUTOSWEEP}/home-light.png`, srcDark: `${AUTOSWEEP}/home.png`, label: "The redesigned Home screen, leading with the balance", tag: "After" },
      ],
      highlight: { label: "Result, measured in the design files", value: "Balance 2 taps → 0 · Reload 7 decisions → 3 · Contrast failures 31+ → 0" },
    },
    contribution: [
      "Audited all 41 captured screens and wrote up 32 findings, each with severity, evidence and a recommendation.",
      "Used the app's own Customer Care form as the research: every support reason became a screen to design.",
      "Designed 29 screens in Light and Dark on a two-mode token collection, with five shared components and a wired prototype.",
      "Scanned every tappable control for dead ends and built the six screens they pointed to.",
    ],
    problem: [
      "Autosweep is the prepaid RFID toll system for the Skyway, SLEX, STAR, TPLEX and NAIAX tollways, with over a million registered customers. Its companion app is where drivers check balance, reload, and get help when a sticker fails to read or a charge looks wrong.",
      "Every session starts with one of three questions: do I have enough load, was that charge right, did my money arrive. The app answered none of them on the first screen. The balance was two taps deep, two of four primary tabs did not work, and there was no transaction history at all.",
      "The money moments were the quietest and the most damaging. A ₱13 convenience fee appeared only at the final summary, and bank passwords were typed into an Autosweep-branded webview with no URL bar. This is an independent case study, not client work; all sample data is invented.",
    ],
    process: [
      {
        heading: "Auditing against the app's own support form",
        body: "I reviewed all 41 captured screens and documented 32 findings with severity, evidence and a recommendation each. The Customer Care form listed the reasons people contact Autosweep: incorrect charging, uncredited load, unreadable sticker, request for statement. That list became the research: every support category that becomes a screen is a call that does not happen.",
        imageLabel: "The original Home screen — no balance, a placeholder greeting, and a disabled primary tab",
        aspect: "portrait",
        image: `${AUTOSWEEP}/before-home.png`,
      },
      {
        heading: "Leading with the balance, and its status",
        body: "Each vehicle card now shows the balance in 38pt numerals, a plain-language status chip, sticker status, and a Reload button inside the card. A low-balance state turns the card amber and offers auto-reload, so the app tells you before the toll plaza does. The last three transactions and any operator announcement sit directly beneath.",
        imageLabel: "Redesigned Home in its low-balance state — amber banner, status chip, Reload now, auto-reload prompt",
        aspect: "portrait",
        image: `${AUTOSWEEP}/home-low-balance.png`,
      },
      {
        heading: "Reloading in three decisions, fee first",
        body: "The original flow asked users to classify their provider, retyped the amount on every method screen, and revealed the fee at the end. The redesign inverts it: amount with presets and a live total, then one grouped provider list showing each fee, then review. Bank sign-in moves to the system browser behind a plain-language interstitial, and an in-app receipt closes the loop.",
        imageLabel: "Reload step 2 — every provider in one list with its fee, saved card pre-selected",
        aspect: "portrait",
        image: `${AUTOSWEEP}/reload-method-light.png`,
        imageDark: `${AUTOSWEEP}/reload-method.png`,
      },
    ],
    solution: {
      body: "Twenty-nine screens in Light and Dark, built on a two-mode token collection so the themes cannot drift, with five shared components and a wired prototype. A five-tab shell only lists things that work; Activity replaces the six-dropdown statement generator; Traffic and Help are native instead of an embedded website. After the main screens, I scanned every tappable control for dead ends and built the six screens they pointed to, from a notifications inbox to auto-reload settings.",
      gallery: [
        {
          label: "Activity ledger",
          caption: "Every toll and reload with its running balance, grouped by day, with a one-tap dispute from the detail view.",
          aspect: "portrait",
          image: `${AUTOSWEEP}/activity.png`,
        },
        {
          label: "Native traffic",
          caption: "Per-tollway status with freshness timestamps and advisories — replacing a webview blocked by a 2018 consent modal.",
          aspect: "portrait",
          image: `${AUTOSWEEP}/traffic.png`,
        },
        {
          label: "Help with visible numbers",
          caption: "Hotlines with hours and a Call button, one account pre-selected, a plain-language concern picker, and ticket tracking after sending.",
          aspect: "portrait",
          image: `${AUTOSWEEP}/help.png`,
        },
        {
          label: "Notifications and auto-reload",
          caption: "Two of the screens the dead-end scan produced: the inbox behind the Home bell, and the settings two other screens were already promising.",
          aspect: "portrait",
          image: `${AUTOSWEEP}/notifications.png`,
        },
      ],
    },
    outcome: {
      summary:
        "Measured from the design files rather than live users: the balance moved from two taps to zero, a reload went from seven screens to three decisions with the fee shown on step one, and the brand green was darkened twelve percent to clear WCAG AA on every button label, link and chip — taking contrast failures from more than thirty to none, verified in both themes. The next step is validating with drivers.",
      metrics: [
        { label: "Taps to see the balance", value: "2 → 0" },
        { label: "Decisions to complete a reload", value: "7 → 3" },
        { label: "WCAG AA contrast failures", value: "31+ → 0" },
      ],
    },
  },
  {
    slug: "google-maps-ph-tolls",
    title: "Google Maps PH — Toll Estimates & RFID Readiness",
    role: "Product Designer (independent concept)",
    timeframe: "May 2025 – Dec 2026",
    category: "Mobile",
    tools: ["Figma", "Desk research", "Design tokens", "State mapping"],
    platforms: ["iOS", "Android"],
    summary:
      "A concept that adds peso toll estimates to Google Maps in the Philippines, with Easytrip and Autosweep balances checked before you drive.",
    coverLabel: "Route details with an estimated toll card and a toll readiness block, one card per RFID account",
    coverAspect: "portrait",
    figmaFileUrl: "https://www.figma.com/design/6zJCuPWLImpzy3qkUZxb23/Google-Maps-PH-Tolls-%E2%80%94-Concept-Case-Study?node-id=31-1090",
    cover: `${GMAPS_TOLLS}/route-details-light.png`,
    coverDark: `${GMAPS_TOLLS}/route-details.png`,
    tone: 2,
    featured: false,
    tint: "blue",
    contribution: [
      "Analysed three screenshots of the current Google Maps app, keeping what I observed apart from what I inferred.",
      "Researched how Philippine tolls are priced and paid: Toll Regulatory Board rate matrices, the Easytrip and Autosweep split, One RFID and reload limits.",
      "Wrote the calculation rules for totals, per-account shortfalls and reloads, and the cases where a figure must be withheld.",
      "Designed 31 screens in light and dark across five flows, on shared components and tokens.",
      "Revisited the concept in December 2026 for One RFID, All Tollways and the 2025–2026 rate changes.",
    ],
    problem: [
      "Plan a drive from Gen. Trias to La Union in Google Maps and it tells you the route has tolls. It doesn't say how much, which RFID account pays for which stretch, or whether either account has enough on it.",
      "Luzon expressways run on two RFID systems: Easytrip on the MPTC roads and Autosweep on the SMC roads. Finding out means leaving Maps for two apps, checking two balances and reloading in a third, often from the car.",
      "Google Maps has shown toll prices in other countries since 2022. This concept asks what it would take to bring them to the Philippines with both accounts built in. It is independent and unaffiliated; every peso figure and account is sample data.",
    ],
    process: [
      {
        heading: "Starting from the screen Maps already has",
        body: "I worked from three screenshots of the current app and listed what each one shows. Route results and route details both say \"Tolls\" with no amount. That set the first rule: extend the screen, don't invent a new one. The toll card reuses the information row already in the sheet, and account readiness is a list of cards below it.",
        imageLabel: "The current Google Maps route details: \"This route has tolls.\" with no amount and no account information",
        aspect: "portrait",
        image: `${GMAPS_TOLLS}/ref-route-details.png`,
      },
      {
        heading: "Pricing the trip from TRB matrices",
        body: "Each tolled section is priced from the Toll Regulatory Board's published matrices, for the selected vehicle class and the entry and exit points, and shows the date it was checked. Rates moved several times during this project: SCTEX in September 2025, SLEX and STAR in January 2026, NLEX later that month. So every total says where it came from.",
        imageLabel: "Toll breakdown with each section, its operator and RFID account, and a subtotal per account",
        aspect: "portrait",
        image: `${GMAPS_TOLLS}/toll-breakdown-light.png`,
        imageDark: `${GMAPS_TOLLS}/toll-breakdown.png`,
      },
      {
        heading: "Two accounts, never one wallet",
        body: "Totals, shortfalls and reloads are worked out per RFID account, because an Easytrip balance can't pay an Autosweep gantry. \"Autosweep is short ₱500\" is something you can act on; a combined figure isn't. The 2026 update added One RFID, All Tollways, launched in October 2025, as information only: enrolment is opt-in, and two accounts are still the norm.",
        imageLabel: "Choosing which account to link, with the roads each provider covers and a note on One RFID",
        aspect: "portrait",
        image: `${GMAPS_TOLLS}/choose-provider-light.png`,
        imageDark: `${GMAPS_TOLLS}/choose-provider.png`,
      },
      {
        heading: "Unknown is not zero",
        body: "A balance that fails to load, or is too old to trust, shows as unknown with its age, and Maps doesn't claim you're ready. The same rule covers money in transit. A reload that's paid but not yet credited by the provider is never added to the usable balance, because a gantry only sees what the provider has confirmed.",
        imageLabel: "Toll readiness with one stale balance and one provider not responding, shown as unknown rather than zero",
        aspect: "portrait",
        image: `${GMAPS_TOLLS}/stale-balance-light.png`,
        imageDark: `${GMAPS_TOLLS}/stale-balance.png`,
      },
    ],
    solution: {
      body: "Thirty-one screens in light and dark across five flows: route planning, account linking, balances and route changes, reload, and navigation. Each state that could mislead has its own screen, from a partial rate to a provider outage, a pending credit or a reroute mid-trip. Driving is never blocked: a shortfall gets a plain warning and a one-tap reload, and Start stays available.",
      gallery: [
        {
          label: "Route results",
          caption: "The bare \"Tolls\" label gains a peso estimate on the route row and on each route callout, so routes compare on cost as well as time.",
          aspect: "portrait",
          image: `${GMAPS_TOLLS}/route-results-light.png`,
          imageDark: `${GMAPS_TOLLS}/route-results.png`,
        },
        {
          label: "Paid, waiting for the provider",
          caption: "The pending credit sits on its own line and isn't counted as usable until Autosweep confirms it.",
          aspect: "portrait",
          image: `${GMAPS_TOLLS}/reload-pending-light.png`,
          imageDark: `${GMAPS_TOLLS}/reload-pending.png`,
        },
        {
          label: "Partial estimate",
          caption: "A section with no verified rate is named, and the total becomes \"at least\" a figure rather than a guess.",
          aspect: "portrait",
          image: `${GMAPS_TOLLS}/data-incomplete-light.png`,
          imageDark: `${GMAPS_TOLLS}/data-incomplete.png`,
        },
        {
          label: "Start anyway",
          caption: "Starting with a shortfall names the plazas affected and offers a reload, then stays quiet once navigation begins.",
          aspect: "portrait",
          image: `${GMAPS_TOLLS}/start-shortfall-light.png`,
          imageDark: `${GMAPS_TOLLS}/start-shortfall.png`,
        },
      ],
    },
    outcome: {
      summary:
        "This is an untested concept, and the research says so: no interviews or analytics were run. Maps already knows a route has tolls, so the estimate is mainly a data question. Reading balances and reloading inside Maps would need agreements with MPTC and SMC, as no public API was found. Without them, a fallback still works: show the estimate, then hand off to the provider's app.",
    },
  },
  {
    slug: "coffee-bean-swirl-rewards",
    title: "The Coffee Bean & Tea Leaf — Swirl Rewards App",
    role: "Product Designer (independent concept)",
    timeframe: "2026",
    category: "Mobile",
    tools: ["Figma", "Benchmarking", "Design tokens", "Material 3"],
    platforms: ["iOS", "Android"],
    summary:
      "A concept app that moves CBTL Philippines' Swirl Rewards card off a desktop web form and onto the phone: points, pay, order ahead and holiday e-stamps.",
    coverLabel: "Swirl Rewards Home — points balance with its peso value, quick actions, e-stamp tracker and a floating dock with Pay",
    coverAspect: "portrait",
    cover: `${SWIRL}/home.png`,
    coverDark: `${SWIRL}/home-dark.png`,
    prototypeUrl: swirlProto("87:4967").url,
    prototypeEmbedUrl: swirlProto("87:4967").embedUrl,
    prototypeAndroid: {
      ...swirlProto("105:5490"),
      poster: `${SWIRL}/android-home.png`,
      posterDark: `${SWIRL}/android-home-dark.png`,
    },
    prototypeFlows: [
      { label: "First visit", links: { ios: swirlProto("87:4967"), android: swirlProto("105:5490") } },
      { label: "Pay & redeem", links: { ios: swirlProto("92:5407"), android: swirlProto("105:5904") } },
      { label: "Giving finale", links: { ios: swirlProto("113:6570"), android: swirlProto("117:7298") } },
      { label: "Double Stamp Day", links: { ios: swirlProto("168:10190"), android: swirlProto("179:11591") } },
      { label: "Rewards", links: { ios: swirlProto("176:11126"), android: swirlProto("179:11873") } },
      { label: "Wallet", links: { ios: swirlProto("159:9441"), android: swirlProto("179:10856") } },
      { label: "Account", links: { ios: swirlProto("156:9238"), android: swirlProto("179:10675") } },
      { label: "Edge states", links: { ios: swirlProto("114:6795"), android: swirlProto("117:7807") } },
    ],
    tone: 3,
    featured: false,
    tint: "violet",
    contribution: [
      "Turned the published program rules (₱195 card, 5 points per ₱100, 1 point = ₱1, 16 + 4 holiday stamps) into the screens that show each one.",
      "Benchmarked the Starbucks® PH app and kept its structure, changing only what Swirl's program does differently.",
      "Designed iOS and Android (Material 3) screens with a floating-dock navigation, then wired them into story prototypes whose totals and balances update live through Figma variables.",
      "Built the order flow from the real 2026 CBTL menu, with its sizes, milk swaps and add-ons.",
    ],
    problem: [
      "A Swirl Rewards Card is a ₱195 plastic card bought at the counter. To earn and track points, members register it on a desktop web portal with the 16-digit card number and a password.",
      "That leaves points out of sight. Checking a balance means opening a website, sign-up is a 20-field form, and the card can't reload, pay or order. Holiday promos like The Giving Collection, 20 stamps for a tumbler or tote, run on paper beside it.",
      "Many members also carry the Starbucks® PH app, so the bar is set. This is an independent concept, not client work; balances, cards and stores are sample data.",
    ],
    process: [
      {
        heading: "Starting from the web portal",
        body: "The current experience is a login form and a long registration page. Instead of redesigning the form, the app replaces it: linking a card takes the card number and a PIN, because the member already has an app account. Every program rule then gets one clear home on screen.",
        imageLabel: "Simplified redraw of the current Swirl Rewards web portal login",
        aspect: "video",
        image: `${SWIRL}/before-web-portal.png`,
      },
      {
        heading: "Points with a peso value, rewards with progress",
        body: "Because 1 point equals ₱1, the balance always shows its peso value: 148 pts = ₱148. Rewards follow the Starbucks® card pattern of Details and Use, but a reward you can't afford yet shows how many points are left instead of a dead, greyed-out button.",
        imageLabel: "Rewards screen — points card and reward cards with Use buttons",
        aspect: "portrait",
        image: `${SWIRL}/rewards.png`,
        imageDark: `${SWIRL}/rewards-dark.png`,
      },
      {
        heading: "Holiday stamps, finally visible",
        body: "The Giving Collection asks for 16 stamps from regular drinks and 4 from Holiday drinks before January 10. The tracker shows both counts, a countdown, and the four rewards with product photos, so members can see which one they're working toward.",
        imageLabel: "The Giving Collection e-stamp tracker with progress, stamp grid and countdown",
        aspect: "portrait",
        image: `${SWIRL}/e-stamps.png`,
        imageDark: `${SWIRL}/e-stamps-dark.png`,
      },
      {
        heading: "Same drink, different ways",
        body: "Ordering for two is common at a café: one Mocha with oat milk, one with soy. A single quantity stepper can't express that, so every distinct customization gets its own bag line with a short summary, a stepper for identical copies, and Edit. After adding a drink, a prompt offers to customize another.",
        imageLabel: "Bag with two Mocha Ice Blended lines, one with oat milk and one with soy, each with Edit and a quantity stepper",
        aspect: "portrait",
        image: `${SWIRL}/bag-multi.png`,
        imageDark: `${SWIRL}/bag-multi-dark.png`,
      },
    ],
    solution: {
      body: "Fifteen iOS screens and an Android set adapted to Material 3, sharing one plum-and-cream system taken from the CBTL website. Ordering uses the real menu and shows the points and stamps each drink earns before you pay. Navigation is a floating dock with Pay as its own button, one tap from any screen, with the classic tab bar kept as a tested fallback.",
      gallery: [
        {
          label: "Order ahead",
          caption: "The 2026 menu by category, pickup store up top, and a bag that follows you down the list.",
          aspect: "portrait",
          image: `${SWIRL}/order-menu.png`,
          imageDark: `${SWIRL}/order-menu-dark.png`,
        },
        {
          label: "Drink detail",
          caption: "Real sizes and prices, milk swaps and add-ons, with the points and stamp it earns.",
          aspect: "portrait",
          image: `${SWIRL}/product.png`,
          imageDark: `${SWIRL}/product-dark.png`,
        },
        {
          label: "Pay with your Swirl card",
          caption: "Card, balance and barcode on one screen, with Manage and Top Up underneath.",
          aspect: "portrait",
          image: `${SWIRL}/pay.png`,
          imageDark: `${SWIRL}/pay-dark.png`,
        },
        {
          label: "Android",
          caption: "The same system in Material 3: a tonal floating toolbar and Pay as a docked button.",
          aspect: "portrait",
          image: `${SWIRL}/android-home.png`,
          imageDark: `${SWIRL}/android-home-dark.png`,
          device: "android",
        },
      ],
    },
    outcome: {
      summary:
        "A concept, not a shipped product, so there are no usage numbers yet. What it shows is that every rule of the program has a place on screen, and that a member can check, pay, order and track stamps without the web portal. Next comes a moderated test with Swirl members, measuring card-linking time and time to barcode at the counter.",
    },
  },
  {
    slug: "extractly-document-ai",
    title: "Extractly — Document AI",
    role: "Lead Product Designer",
    timeframe: "2025 – 2026",
    category: "AI Products",
    tools: ["Figma", "FigJam", "Dovetail", "Linear"],
    summary:
      "A document-operations platform that turns high-volume financial paperwork into reviewable, policy-aware work across intake, extraction, exceptions, and posting.",
    coverLabel: "Extractly operations dashboard — queue health, pipeline status, and work that needs attention",
    cover: `${EXTRACTLY}/dashboard-light.png`,
    coverDark: `${EXTRACTLY}/dashboard.png`,
    tone: 3,
    featured: true,
    tint: "violet",
    band: {
      media: "browser",
      images: [{ src: `${EXTRACTLY}/dashboard-light.png`, srcDark: `${EXTRACTLY}/dashboard.png`, label: "Extractly operations dashboard — queue health, pipeline status, and work that needs attention" }],
      highlight: { label: "What I designed", value: "The operating queue, the review workspace and shared quality analytics" },
    },
    problem: [
      "Extractly is a sanitized, NDA-safe reconstruction of a client engagement. Company names, real data, and proprietary flows have been replaced with a fictional stand-in that preserves the design problem and the decisions behind it.",
      "Back-office teams were processing thousands of financial and tax documents a month almost entirely by hand: reading scanned invoices, receipts, purchase orders, and BIR forms, then re-keying every field into downstream systems. It was slow and hard to audit, and one mistyped TIN or amount could cascade into reconciliation and compliance problems.",
      "The automation already existed. People just didn't trust it. So the real design problem was legibility and control: show what the model knows, explain why a field needs attention, and make every human decision traceable from intake through posting.",
    ],
    process: [
      {
        heading: "Designing the operating queue",
        body: "I mapped the product around the decisions operators make before opening a document: what is waiting, why it stopped, who owns it, and how close it is to breaching an SLA. Saved views, layered filters, bulk actions, confidence signals, and intake states turn the documents table into an operating queue rather than a passive archive.",
        imageLabel: "Extractly document queue with saved views, layered filters, bulk actions, and confidence states",
        image: `${EXTRACTLY}/documents-light.png`,
        imageDark: `${EXTRACTLY}/documents.png`,
      },
      {
        heading: "Explaining why review is needed",
        body: "The review workspace keeps the source, extracted fields, business rules, and audit context in one place. Reviewers can jump directly to fields that require attention, see the model value beside its normalised result, and understand the policy behind a warning before they confirm or correct it. Duplicate handling, reprocessing, comments, and escalation stay inside the same task flow.",
        imageLabel: "Extractly review workspace with source document, explainable field checks, rules, and activity",
        image: `${EXTRACTLY}/review-light.png`,
        imageDark: `${EXTRACTLY}/review.png`,
      },
      {
        heading: "Making quality operational",
        body: "Analytics were expanded from personal performance into a shared quality view. Leads can compare first-pass verification, exception mix, queue age, reviewer throughput, document-type accuracy, and SLA health without exporting the work to a spreadsheet. The same language and status model carry from the dashboard into each drill-down.",
        imageLabel: "Extractly analytics overview with quality, exception, queue-age, and reviewer signals",
        image: `${EXTRACTLY}/performance-light.png`,
        imageDark: `${EXTRACTLY}/performance.png`,
      },
    ],
    solution: {
      body: "The result is a connected document-operations workspace. Intake catches failures and duplicates early; the queue routes work by status, confidence, ownership, and SLA; the review workspace pairs evidence with policy; and analytics help leads improve the system instead of merely counting completed documents. Client-facing exception and approval flows extend the same model beyond the internal operations team.",
      gallery: [
        {
          label: "Extractly dashboard",
          caption:
            "The operations control room brings urgent work, pipeline health, recent activity, SLA risk, and each reviewer's next action into one scan.",
          image: `${EXTRACTLY}/dashboard-light.png`,
          imageDark: `${EXTRACTLY}/dashboard.png`,
        },
        {
          label: "Extractly sign-in",
          caption: "A restrained, enterprise-ready entry point with password and single sign-on paths for connected organisations.",
          image: `${EXTRACTLY}/login-light.png`,
          imageDark: `${EXTRACTLY}/login.png`,
        },
      ],
    },
    outcome: {
      summary:
        "The redesigned product gives operators a clearer path from intake to resolution. Reviewers can focus on the fields and exceptions that genuinely need judgement, understand the rule behind each warning, and resolve work without switching tools. Leads gain a shared view of queue health, quality, and process friction, while client approvers receive focused decisions instead of internal operational noise. The qualitative result is a system that makes automation easier to trust because its limits, evidence, and handoffs remain visible.",
    },
  },
  {
    slug: "maybahaba-flood-reports",
    title: "MayBahaBa — Flood Reports",
    role: "Product Designer (solo project)",
    timeframe: "2026",
    category: "Mobile",
    tools: ["Figma", "Next.js", "Supabase"],
    summary:
      "A free flood-condition app for Metro Manila motorists, built on one rule: never tell someone a road is clear when nobody actually knows.",
    coverLabel: "MayBahaBa on a phone — search, the answer card, and the report flow",
    cover: `${MAYBAHABA}/cover-light.png`,
    coverDark: `${MAYBAHABA}/cover.png`,
    tone: 1,
    featured: false,
    tint: "blue",
    band: {
      media: "image",
      images: [{ src: `${MAYBAHABA}/cover-light.png`, srcDark: `${MAYBAHABA}/cover.png`, label: "MayBahaBa on a phone — search, the answer card, and the report flow" }],
      highlight: { label: "Design rule", value: "Absence of data is never shown as safety. A report stops counting as current after 3 hours." },
    },
    problem: [
      "During heavy rain, picking a route means piecing together Facebook posts, group chats, and radio reports. Scattered, unverifiable, often hours old. The real question is narrower than any of them answer: may baha ba sa dadaanan ko?",
      "The trap in a crowdsourced map is its emptiest state. With nothing reported, the interface is one careless sentence away from implying the road is clear. That is the difference between a useful tool and one that puts someone in chest-deep water at 2am on Katipunan.",
      "Two constraints shaped the rest. It had to cost nothing to run, which ruled out paid maps and geocoding. And it had to work without accounts, because a sign-up wall would kill the only data source the app has.",
    ],
    process: [
      {
        heading: "Making one question answerable",
        body: "The app gets used one-handed, before pulling out of a parking space. So the home screen is a single input with two shortcuts, use my location or drop a pin, and everything past it collapses into one answer card. Depth is named the way people say it out loud: gutter deep, bukong-bukong, tuhod, baywang, hindi madaanan.",
        imageLabel: "MayBahaBa search screen and the resulting flood condition card",
        image: `${MAYBAHABA}/search-to-answer-light.png`,
        imageDark: `${MAYBAHABA}/search-to-answer.png`,
      },
      {
        heading: "Designing the state nobody screenshots",
        body: "The empty state got more attention than any other screen. It never says a road is passable. It says no one has reported here, then says plainly that this does not mean there is no flood. Reports also age out, stale at three hours and expired at six, so an old sighting stops answering a question about right now.",
        imageLabel: "The two empty states — no recent report at a point, and across a whole city",
        image: `${MAYBAHABA}/honesty-light.png`,
        imageDark: `${MAYBAHABA}/honesty.png`,
      },
      {
        heading: "Two questions, not one vote",
        body: "Validation is split in two, because it answers two things. May baha pa ba? keeps a report current. Tama ba ito? judges whether it was right at all. A report can be accurate and no longer true. Confirmations refresh it, disputes lower confidence and send it to a human queue, and anonymous tapping never clears a warning by itself.",
        imageLabel: "The answer card and a detail of its two validation controls",
        image: `${MAYBAHABA}/validation-light.png`,
        imageDark: `${MAYBAHABA}/validation.png`,
      },
    ],
    solution: {
      body:
        "Search a street, barangay, or city, or drop a pin, and the app returns the nearest recent report: depth, how long ago, how much agreement behind it. Then it hands off to Waze, Google Maps, or OpenStreetMap instead of pretending to navigate. Reporting is the same flow in reverse, no account required.",
      gallery: [
        {
          label: "The flood depth selector",
          caption:
            "Reporting depth without a ruler: a slider bound to Filipino depth terms, a waterline rising against real vehicles, and the MMDA passability band that follows.",
          image: `${MAYBAHABA}/depth-picker-light.png`,
          imageDark: `${MAYBAHABA}/depth-picker.png`,
        },
        {
          label: "Area summary and the report flow",
          caption: "A whole city returns a ranked summary instead of a wall of pins, and reporting stays on one screen.",
          image: `${MAYBAHABA}/area-summary-light.png`,
          imageDark: `${MAYBAHABA}/area-summary.png`,
        },
      ],
    },
    outcome: {
      summary:
        "MayBahaBa is a working MVP, so the result is the rules it locks in. Absence of data is never shown as safety. Currency and accuracy are judged separately. And every service behind it was picked so the app can keep running for free.",
      metrics: [
        { label: "Filipino depth levels, gutter deep to hindi madaanan", value: "8" },
        { label: "before a report stops counting as current", value: "3 hrs" },
        { label: "running cost, by constraint", value: "₱0" },
      ],
    },
  },
  {
    slug: "house-of-retrievers-ph",
    title: "House of Retrievers PH",
    role: "Designer & Developer",
    timeframe: "2026",
    category: "Community & Non-profit",
    tools: ["Figma", "Next.js", "Postgres"],
    platforms: ["Web", "Admin on desktop & phone"],
    summary:
      "The public home and volunteer-run back office of a Filipino furparent non-profit, from a breed-named front door to the event gate.",
    coverLabel: "House of Retrievers PH hero — \"Good dogs. Good people. Greater Good.\"",
    websiteUrl: "https://www.houseofretrieversph.org/",
    cover: `${HOR}/hero.jpg`,
    tone: 2,
    featured: true,
    tint: "blue",
    band: {
      media: "image",
      images: [{ src: `${HOR}/hero.jpg`, label: "House of Retrievers PH hero — \"Good dogs. Good people. Greater Good.\"" }],
      highlight: { label: "The ask", value: "Join first: member, volunteer, partner. Money is the quieter second ask." },
    },
    problem: [
      "House of Retrievers PH turns a furparent community into service: volunteer outreach, practical care learning, and gatherings whose proceeds go to a named beneficiary. The site is its front door.",
      "The hardest thing on the page is the name. It says where the pack came from, and dropping it would throw away what made the community cohere. But the door is open well past goldens, and a breed in the wordmark is the fastest way to make a rescue owner feel uninvited.",
      "The second problem is the ask. Most non-profit sites are built around a donate button. This community's currency is turnout, someone bringing their dog and their Saturday. That is a harder yes than money.",
      "The third problem sits behind the page. The same few volunteers run every event: sign-ups, payment checks, sponsor letters and the door. The admin has to suit people who do this on a Saturday, not as a job.",
    ],
    process: [
      {
        heading: "Letting the headline do the work",
        body: "Every section headline is a turn: a plain line in black, then the clause that changes it in gold italic. Good dogs. Good people. Greater Good. More than a breed. A way to give back. The pattern is the argument. It walks a visitor from breed to cause four times before the footer.",
        imageLabel: "Hero — the headline pattern, the shared promise card, and \"Join the pack\"",
        image: `${HOR}/hero.jpg`,
      },
      {
        heading: "Answering \"is this for me?\"",
        body: "\"More than a breed\" sits first after the hero, because that is the question a non-retriever owner is already holding. The three pillars under it, outreach, better care, and gatherings that give back, are none of them breed-gated. The logo helps too: two dogs, one golden, one black.",
        imageLabel: "\"More than a breed. A way to give back.\" above the first of three purpose pillars",
        image: `${HOR}/purpose-pillars.jpg`,
      },
      {
        heading: "Keeping a volunteer-run site alive",
        body: "A small non-profit cannot hand-update a website between engagements, and a stale site reads as a dead one. So the proof of life is the community's own Instagram, embedded and dated. It costs nobody an update, and the homepage is never older than the last thing the pack did.",
        imageLabel: "\"Life with the retrievers\" — the live Instagram feed with post dates",
        image: `${HOR}/from-the-pack.jpg`,
      },
      {
        heading: "An admin that opens on people",
        body: "The dashboard answers two questions in order: what needs you today, then what is coming up. Each new member, partner or volunteer opens the record it is about. Events show how full they are. The sidebar collapses to icons with tooltips, and on a phone it becomes a full menu.",
        imageLabel: "Admin dashboard — \"Needs you\" follow-ups beside upcoming events and capacity",
        image: `${HOR}/admin-dashboard.jpg`,
      },
      {
        heading: "Brands say yes event by event",
        body: "Sponsors don't commit to the whole community, so brands live in a directory and are invited per event. The Brand tracker records each reply, the role and what they're giving. Only brands that said Yes appear on the public site. Unsaved edits are outlined in gold until saved.",
        imageLabel: "Brand tracker — per-event invites, replies and giving, with two unsaved changes",
        image: `${HOR}/admin-brand-tracker.jpg`,
      },
      {
        heading: "A welcome at the door, not a ticket check",
        body: "Volunteers scan the QR from each guest's confirmation, type the code, or find them by name. A successful check-in greets the guest by name, for this event, with their furbaby's photo or their initials. A separate display screen shows the same welcome to the arriving crowd.",
        imageLabel: "Check-in — the welcome card for a guest and their dog after a scan",
        image: `${HOR}/admin-checkin-welcome.jpg`,
      },
    ],
    solution: {
      body:
        "The asks form a ladder: member, volunteer, partner. Money comes second: \"Support the pack\" funds a community activity and sits below the three ways in. Behind it, one admin carries every yes through: registrations and payment checks, guest and brand replies, a team chat, and a door that greets each guest and their dog by name.",
      gallery: [
        {
          label: "Three ways in",
          caption: "Member, volunteer, partner — three sizes of yes, so nobody who wants to help leaves empty-handed. Support the pack sits below, as the smaller ask.",
          image: `${HOR}/ways-to-join.jpg`,
        },
        {
          label: "The closing invitation",
          caption: "The last frame, in one line: \"There’s always room for one more pawsome pawmily.\" Not one more retriever.",
          image: `${HOR}/closing-invite.jpg`,
        },
        {
          label: "Registrations",
          caption: "Every registrant, their furbaby, ticket and payment, with payments waiting on a receipt check flagged at the top.",
          image: `${HOR}/admin-registrations.jpg`,
        },
        {
          label: "Guest tracker",
          caption: "Invited guests, their reply and whether they show on the event page, with letters sent to several at once.",
          image: `${HOR}/admin-guest-tracker.jpg`,
        },
        {
          label: "Team chat",
          caption: "One room for the admin team, open from any page, with emoji presets for quick replies at a busy gate.",
          image: `${HOR}/admin-team-chat.jpg`,
        },
        {
          label: "Check-in display screen",
          caption: "The welcome shown on a screen at the venue, with the latest arrivals and the count along the bottom.",
          image: `${HOR}/admin-checkin-display.jpg`,
        },
        {
          label: "Admin dashboard on a phone",
          caption: "The same dashboard, stacked into one column for admins working from a phone.",
          aspect: "portrait",
          image: `${HOR}/admin-dashboard-phone.jpg`,
        },
        {
          label: "Check-in welcome on a phone",
          caption: "The door works from a volunteer's phone: scan, welcome, and \"Ready for the next guest\".",
          aspect: "portrait",
          image: `${HOR}/admin-checkin-welcome-phone.jpg`,
        },
      ],
    },
    outcome: {
      summary:
        "The site's job is turning followers into turnout, not simply being found. It asks for time instead of money, names a beneficiary for every gathering, and treats the breed in its name as history, not a rule. The admin gives the volunteers behind that turnout one place to run it, from desk or gate.",
    },
  },
  {
    slug: "house-of-retrievers-ph-app",
    title: "House of Retrievers PH: My ComPAWnion App",
    role: "Senior Product Designer & Developer",
    timeframe: "2026",
    category: "Community & Non-profit",
    tools: ["Figma", "Product strategy", "Next.js"],
    platforms: ["Web", "iOS & Android", "iPadOS"],
    summary:
      "A warm, practical community app that helps Filipino furparents show up for their dogs, their pack, and the causes they care about.",
    coverLabel: "My ComPAWnion app concept — a welcoming House of Retrievers PH community experience",
    coverAspect: "portrait",
    cover: `${HOR_APP}/app-home.png`,
    tone: 2,
    featured: false,
    problem: [
      "House of Retrievers PH is more than a breed community. It is a group of people who want a better, more generous life with their dogs, and who are willing to turn that care outward through events, learning, and service.",
      "The old experience made those pieces feel scattered. Announcements, events, dog profiles, beneficiary stories, and transparency updates all mattered, but they did not yet feel like one place a furparent would return to every week.",
      "The design challenge was to make the app useful on an ordinary Tuesday as well as during a fundraiser: personal enough for a person's dogs, social enough for the pack, and clear enough that every contribution can be understood.",
    ],
    process: [
      {
        heading: "Giving the pack a home screen",
        body: "The home experience starts with what members actually need: announcements, upcoming events, and a gentle path into the community. The tone stays friendly and editorial, while the structure makes it easy to see what is new, what is next, and where a member can help.",
        imageLabel: "My ComPAWnion home and announcements experience for everyday member updates",
        aspect: "portrait",
        image: `${HOR_APP}/app-home.png`,
      },
      {
        heading: "Making events feel worth showing up for",
        body: "Events are treated as the heartbeat of the product, not a calendar dump. A member can understand the invitation, see who it is for, open the details, join the waitlist when space is tight, and come back later to the photos and the story of what the gathering made possible.",
        imageLabel: "Event listing, event detail, attendance states, and photo album direction",
        aspect: "portrait",
        image: `${HOR_APP}/app-event.png`,
      },
      {
        heading: "Connecting dogs, people, and trust",
        body: "Profiles give the community a human shape: a member can introduce themselves, add their dogs, and move between personal context and the shared pack. Beneficiary pages and transparency reports complete the loop, showing where care goes after the event ends.",
        imageLabel: "Member and dog profiles alongside beneficiaries and transparency reporting",
        aspect: "video",
        image: `${HOR_APP}/app-profile.png`,
      },
    ],
    solution: {
      body:
        "My ComPAWnion brings the pack into one calm, approachable space. Members can keep up with announcements, discover and join events, meet one another through profiles and community rooms, and follow beneficiary and transparency updates without losing the warmth that makes the organisation feel personal. The same design language carries across web, iOS, Android, and iPadOS.",
      gallery: [
        {
          label: "The community loop",
          caption: "Home, community, events, and profiles work together so the app supports both belonging and action.",
          aspect: "portrait",
          image: `${HOR_APP}/app-community.png`,
        },
        {
          label: "Care you can follow through",
          caption: "Beneficiary stories and transparency reports keep the relationship between a gathering and its impact visible.",
          aspect: "portrait",
          image: `${HOR_APP}/app-transparency.png`,
        },
      ],
    },
    outcome: {
      summary:
        "The result is a product that feels less like a noticeboard and more like a place to belong. A furparent can find their next reason to participate, keep their own dogs close, and see the care behind each initiative. The app makes the community easier to join while keeping its purpose — good dogs, good people, greater good — in view.",
    },
  },
  {
    slug: "e-portal-employee-portal",
    title: "E-Portal — Employee Portal",
    role: "Designer & Developer",
    timeframe: "2022",
    category: "Enterprise SaaS",
    tools: ["Figma", "MongoDB", "Express", "React", "Node.js"],
    platforms: ["Web", "Mobile web"],
    summary:
      "An in-house employee portal for attendance, leave, claims, reviews and documents, with one request model shared by employees, managers and HR.",
    coverLabel: "E-Portal home — a ranked \"Needs your attention\" card beside the time clock and profile",
    cover: `${EPORTAL}/dashboard.png`,
    tone: 1,
    featured: false,
    tint: "green",
    contribution: [
      "Scoped the portal with HR around four everyday questions, one each for employees, managers and HR admins.",
      "Designed the information architecture, the permission matrix and a component library with light and dark modes.",
      "Designed five end-to-end journeys in Figma: attendance correction, reimbursement, leave, peer review and certificate of employment.",
      "Built the portal on the MERN stack (MongoDB, Express, React, Node.js).",
    ],
    problem: [
      "In 2022 Actimai ran its people processes on spreadsheets, chat threads and email. A missed time-out, a leave request or a taxi receipt each took a different path, and nobody could see where a request stood.",
      "Off-the-shelf suites like Workday and Sprout HR do all of this, but they are built and priced for larger companies. Actimai wanted its own portal, sized to how a Philippine team actually works.",
      "I designed and built it. This case study shows it as E-Portal for MERN Tech, Inc., my own fictional brand. Every person, record and policy value on screen is an example.",
    ],
    process: [
      {
        heading: "Starting from what needs you today",
        body: "Home ranks work before information. A magenta-bordered card lists what needs you, each item with one action: correct a missing time-out, add a receipt, start a peer review. Balances, requests and the team calendar come after. The time clock stays on the right and shows whether your face was verified.",
        imageLabel: "E-Portal employee home with the attention card, time clock and profile summary",
        image: `${EPORTAL}/dashboard.png`,
      },
      {
        heading: "One request model for everything",
        body: "Attendance corrections, leave, overtime and claims share one set of statuses: Draft, Submitted, Needs information, Approved, Declined, Withdrawn. Every form keeps the original record, previews the result and names the person it goes to. A missing punch is an Incomplete log, never silently an absence.",
        imageLabel: "Attendance correction drawer showing the original log, the proposed time-out and the approver",
        image: `${EPORTAL}/attendance-correction.png`,
      },
      {
        heading: "Approvals that show the impact",
        body: "Approval is a capability HR grants, not a job title, and nobody approves their own request. The inbox shows a different detail panel for each request type. A leave request shows team coverage for each day, so a manager can see who is still available before deciding.",
        imageLabel: "Manager approvals inbox with a leave request and its team coverage grid",
        image: `${EPORTAL}/approvals-leave.png`,
      },
      {
        heading: "Claims that start from the receipt",
        body: "Employees upload the receipt first. The portal fills in vendor, amount and date, and shows how confident it is in each field. Fields it can't read, like a TIN or invoice number, stay empty and are flagged for review. Approval and payment are separate states, so a claim can't be counted as paid before the money moves.",
        imageLabel: "Reimbursement review with fields extracted from an uploaded receipt and their confidence",
        image: `${EPORTAL}/reimbursement-review.png`,
      },
      {
        heading: "Giving HR a control room",
        body: "The admin console opens on risks rather than settings: documents waiting, uploads to verify, a peer group too small to keep reviews anonymous, a team with no approver. Delegations are visible and time-boxed. Every change is recorded in an audit history.",
        imageLabel: "HR admin console with waiting work, privacy and routing gaps, and active delegations",
        image: `${EPORTAL}/hr-console.png`,
      },
    ],
    solution: {
      body: "E-Portal brings attendance, leave, reimbursements, performance, documents and the company directory into one place. Each role has its own entry point, and every request follows the same model from draft to decision. Employees can see where a request stands, managers can see the effect of a decision, and HR controls who can see and approve each record.",
      gallery: [
        {
          label: "My requests",
          caption: "Every request in one list, with its status, a timeline and the next step.",
          image: `${EPORTAL}/my-requests.png`,
        },
        {
          label: "Peer review",
          caption: "Year-end peer reviews save as drafts. Anonymity is only promised once the group is large enough.",
          image: `${EPORTAL}/peer-review.png`,
        },
        {
          label: "Org chart",
          caption: "The directory includes an org chart where large teams collapse. Personnel documents never appear here.",
          image: `${EPORTAL}/org-chart.png`,
        },
        {
          label: "Mobile time clock",
          caption: "On a phone, the time clock and the attention list come first, with Time out in the thumb zone.",
          aspect: "portrait",
          image: `${EPORTAL}/mobile-time-clock.png`,
        },
        {
          label: "Mobile leave decision",
          caption: "Managers check team coverage before they approve leave from a phone.",
          aspect: "portrait",
          image: `${EPORTAL}/mobile-leave-decision.png`,
        },
      ],
    },
    outcome: {
      summary:
        "E-Portal gave Actimai its own portal instead of a patchwork of spreadsheets and chat threads. Each request has one path and one status, and approvals and audit history are visible. It was also where I learned to design the rules behind the screens: who can see, change or approve each record.",
    },
  },
];

export function getCaseStudyBySlug(slug: string) {
  return caseStudies.find((project) => project.slug === slug);
}
