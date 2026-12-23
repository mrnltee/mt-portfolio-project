import type { CaseStudy, Category } from "@/types/project";
import { EM_TEE_LIVE, EM_TEE_URL } from "@/lib/site";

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

const EXTRACTIFY = img("extractify-document-ai");
const MAYBAHABA = img("maybahaba-flood-reports");
const HOR = img("house-of-retrievers-ph");
const HOR_APP = img("house-of-retrievers-ph-app");
const AUTOSWEEP = img("autosweep-companion-app");
const SWIRL = img("coffee-bean-swirl-rewards");
const EPORTAL = img("e-portal-employee-portal");
const GMAPS_TOLLS = img("google-maps-ph-tolls");
const EM_TEE = img("em-tee-design-system");

/** Full-screen and embed links that open the Swirl Rewards Figma prototype on a given start screen. */
const swirlProto = (nodeId: string) => {
  const base = "xm0dwqcjj0cXG9RToRlN2q/Coffee-Bean-Swirl-Rewards";
  const node = `node-id=${nodeId.replace(":", "-")}&starting-point-node-id=${encodeURIComponent(nodeId)}&content-scaling=fixed`;
  return {
    url: `https://www.figma.com/proto/${base}?${node}&scaling=scale-down`,
    embedUrl: `https://embed.figma.com/proto/${base}?${node}&scaling=scale-down-width&hide-ui=1&embed-host=share`,
  };
};

/** Full-screen and embed links that open the Google Maps PH Tolls Figma prototype on a given start screen. */
const gmapsTollsProto = (nodeId: string) => {
  const base = "6zJCuPWLImpzy3qkUZxb23/Google-Maps-PH-Tolls-%E2%80%94-Concept-Case-Study";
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
 * COPY RULES (the owner asked for short case studies, Dec 2026; see .impeccable.md → Copy):
 * - Short. `summary` under 22 words (it is also the card text). `problem`: two paragraphs of ~40 words.
 *   `process[].body`, `solution.body` and `outcome.summary`: one paragraph each, ~45 words at most.
 *   Gallery captions: one short sentence.
 * - Never "shipped", "launched" or "in production": several studies are concepts, some proposed to a real
 *   client. Say what was designed, and say plainly when something is a concept.
 * - Plain first person, facts over adjectives. No em dashes, no "not X, but Y" punchlines, no runs of
 *   three for rhythm, no one-line aphorisms. Edit by cutting; never add a claim or a number.
 * - `featured: true` puts the project on the home page as a work band (keep it to three);
 *   it then needs `band`, and `band.highlight` may only restate a fact the study itself makes.
 * - `contribution` is first-person "What I did" bullets. Omit it rather than guess.
 */
export const caseStudies: CaseStudy[] = [
  {
    slug: "autosweep-companion-app",
    title: "Autosweep: Toll App Redesign",
    role: "Product Designer & UX Researcher (independent case study)",
    timeframe: "2026",
    category: "Mobile",
    tools: ["Figma", "Heuristic audit", "Design tokens", "Prototyping"],
    platforms: ["iOS", "Responsive web"],
    summary:
      "An independent audit and redesign of the Autosweep toll app that puts the balance, charges and reloads on the first screen.",
    coverLabel: "Redesigned Autosweep Home: balance-first vehicle card, sticker status, reload, recent activity",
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
      "Audited 41 screens and wrote up 32 findings, each with severity, evidence and a recommendation.",
      "Used the app's Customer Care form as research: each support reason became a screen.",
      "Designed 29 screens in light and dark on a two-mode token collection, with a wired prototype.",
      "Checked every tappable control for dead ends and designed the six screens they pointed to.",
    ],
    problem: [
      "Autosweep is the prepaid RFID toll system for Skyway, SLEX, STAR, TPLEX and NAIAX, with over a million registered customers. Drivers use its app to check their balance, reload and get help.",
      "The first screen answered none of the questions drivers open it with: do I have enough load, was that charge right, did my money arrive. The balance was two taps deep and two of four tabs didn't work. This is an independent case study; all sample data is invented.",
    ],
    process: [
      {
        heading: "Starting from the support form",
        body: "I reviewed 41 screens and logged 32 findings. The Customer Care form lists why people contact Autosweep: wrong charges, uncredited load, unreadable stickers, statement requests. I turned each reason into a screen, so a driver can check it without calling.",
        imageLabel: "The original Home screen: no balance, a placeholder greeting, and a disabled primary tab",
        aspect: "portrait",
        image: `${AUTOSWEEP}/before-home.png`,
        compareWith: {
          image: `${AUTOSWEEP}/home-light.png`,
          imageDark: `${AUTOSWEEP}/home.png`,
          imageLabel: "Redesigned Home: balance-first vehicle card, sticker status, reload, recent activity",
        },
      },
      {
        heading: "Leading with the balance",
        body: "Each vehicle card shows the balance in 38pt numerals, a status chip, sticker status and a Reload button. When the balance runs low, the card turns amber and offers auto-reload. The last three transactions sit underneath.",
        imageLabel: "Redesigned Home in its low-balance state: amber banner, status chip, Reload now, auto-reload prompt",
        aspect: "portrait",
        image: `${AUTOSWEEP}/home-low-balance.png`,
      },
      {
        heading: "Reloading in three decisions, fee first",
        body: "The old flow asked for the amount on every screen and showed the ₱13 fee only at the end. The new one asks for the amount, then lists every provider with its fee, then shows a review. Bank sign-in opens in the system browser.",
        imageLabel: "Reload step 2: every provider in one list with its fee, saved card pre-selected",
        aspect: "portrait",
        image: `${AUTOSWEEP}/reload-method-light.png`,
        imageDark: `${AUTOSWEEP}/reload-method.png`,
      },
    ],
    solution: {
      body: "Twenty-nine screens in light and dark on one two-mode token collection, so the themes stay in step. The tab bar lists only things that work. Activity replaces the six-dropdown statement generator, and Traffic and Help are native screens instead of an embedded website.",
      gallery: [
        {
          label: "Activity ledger",
          caption: "Every toll and reload with a running balance, grouped by day. Disputes start from the detail view.",
          aspect: "portrait",
          image: `${AUTOSWEEP}/activity.png`,
        },
        {
          label: "Native traffic",
          caption: "Status for each tollway with timestamps, replacing a webview stuck behind a 2018 consent pop-up.",
          aspect: "portrait",
          image: `${AUTOSWEEP}/traffic.png`,
        },
        {
          label: "Help with visible numbers",
          caption: "Hotlines with hours and a Call button, a plain concern picker, and ticket tracking.",
          aspect: "portrait",
          image: `${AUTOSWEEP}/help.png`,
        },
        {
          label: "Notifications and auto-reload",
          caption: "Two screens from the dead-end check: the inbox behind the Home bell, and auto-reload settings.",
          aspect: "portrait",
          image: `${AUTOSWEEP}/notifications.png`,
        },
      ],
    },
    outcome: {
      summary:
        "Measured in the design files, not with drivers. The balance went from two taps to zero and a reload from seven decisions to three. Darkening the brand green 12% took contrast failures from more than 31 to none, in both themes. Next: testing with drivers.",
      metrics: [
        { label: "Taps to see the balance", value: "2 → 0" },
        { label: "Decisions to complete a reload", value: "7 → 3" },
        { label: "WCAG AA contrast failures", value: "31+ → 0" },
      ],
    },
  },
  {
    slug: "google-maps-ph-tolls",
    title: "Google Maps PH: Toll Estimates & RFID Readiness",
    role: "Product Designer (independent concept)",
    timeframe: "May 2025 – Dec 2026",
    category: "Mobile",
    tools: ["Figma", "Desk research", "Design tokens", "React"],
    platforms: ["iOS", "Android"],
    summary:
      "A concept for Google Maps in the Philippines: peso toll estimates, plus Easytrip and Autosweep balance checks before you drive.",
    coverLabel: "Route details with an estimated toll card and a toll readiness block, one card per RFID account",
    coverAspect: "portrait",
    websiteUrl: "https://google-ph-tolls-case-study.merneldesign.dev",
    prototypeUrl: gmapsTollsProto("7:4").url,
    prototypeEmbedUrl: gmapsTollsProto("7:4").embedUrl,
    prototypeAndroid: {
      ...gmapsTollsProto("40:47"),
      poster: `${GMAPS_TOLLS}/android-route-details.png`,
      posterDark: `${GMAPS_TOLLS}/android-route-details-dark.png`,
    },
    prototypeFlows: [
      { label: "Route & breakdown", links: { ios: gmapsTollsProto("7:4"), android: gmapsTollsProto("40:47") } },
      { label: "Shortfall & reload", links: { ios: gmapsTollsProto("7:102"), android: gmapsTollsProto("40:88") } },
      { label: "Connect RFID", links: { ios: gmapsTollsProto("10:141"), android: gmapsTollsProto("40:223") } },
      { label: "Manage accounts", links: { ios: gmapsTollsProto("10:430"), android: gmapsTollsProto("40:366") } },
      { label: "Reload recovery", links: { ios: gmapsTollsProto("12:562"), android: gmapsTollsProto("40:655") } },
      { label: "Edge states", links: { ios: gmapsTollsProto("11:371"), android: gmapsTollsProto("40:429") } },
      { label: "Offline fallback", links: { ios: gmapsTollsProto("13:756"), android: gmapsTollsProto("40:872") } },
    ],
    figmaFileUrl: "https://www.figma.com/design/6zJCuPWLImpzy3qkUZxb23/Google-Maps-PH-Tolls-%E2%80%94-Concept-Case-Study?node-id=31-1090",
    cover: `${GMAPS_TOLLS}/route-details-light.png`,
    coverDark: `${GMAPS_TOLLS}/route-details.png`,
    tone: 2,
    featured: false,
    tint: "blue",
    contribution: [
      "Studied three screenshots of the current app, keeping what I saw apart from what I assumed.",
      "Researched Philippine toll pricing and payment rules: TRB Class 1 to 3 matrices, Easytrip, Autosweep and One RFID.",
      "Wrote the rules for per-account totals, shortfalls and reloads, and for withholding stale or unconfirmed balances.",
      "Designed 32 screens per platform for iOS HIG and Android Material 3 in light and dark across seven wired flows, plus a live interactive web prototype.",
    ],
    problem: [
      "Plan a drive from Gen. Trias to La Union and Google Maps says the route has tolls. It doesn't say how much, which RFID account pays for which stretch, or whether either has enough load.",
      "Luzon expressways run on two systems, Easytrip on MPTC roads and Autosweep on SMC roads, so checking means two apps and two balances. Google Maps has shown toll prices in other countries since 2022. This independent concept brings them here; all figures are sample data.",
    ],
    process: [
      {
        heading: "Starting from the screen Maps already has",
        body: "Route results and route details already say \"Tolls\", with no amount. So I extended those screens instead of adding new ones: the estimate reuses the existing information row, and account readiness sits below it as a list of cards.",
        imageLabel: "The current Google Maps route details: \"This route has tolls.\" with no amount and no account information",
        aspect: "portrait",
        image: `${GMAPS_TOLLS}/ref-route-details.png`,
        compareWith: {
          image: `${GMAPS_TOLLS}/route-details-light.png`,
          imageDark: `${GMAPS_TOLLS}/route-details.png`,
          imageLabel: "Proposed route details with estimated tolls (₱1,432) and separate Easytrip and Autosweep readiness cards",
        },
      },
      {
        heading: "Pricing each trip from TRB matrices",
        body: "Each tolled section is priced from the Toll Regulatory Board's published three-class matrix (Class 1 to 3 by axle count and 7.5 ft height clearance) for the entry and exit plazas. Every total shows the date rates were checked.",
        imageLabel: "Toll breakdown with each section, its operator and RFID account, and a subtotal per account",
        aspect: "portrait",
        image: `${GMAPS_TOLLS}/toll-breakdown-light.png`,
        imageDark: `${GMAPS_TOLLS}/toll-breakdown.png`,
      },
      {
        heading: "Totals for each account",
        body: "An Easytrip balance can't pay an Autosweep gantry, so totals, shortfalls and reloads are worked out per account. \"Autosweep is short ₱500\" is something a driver can act on. One RFID, All Tollways (started October 2025) appears as information only, since enrolment is opt-in.",
        imageLabel: "Choosing which account to link, with the roads each provider covers and a note on One RFID",
        aspect: "portrait",
        image: `${GMAPS_TOLLS}/choose-provider-light.png`,
        imageDark: `${GMAPS_TOLLS}/choose-provider.png`,
      },
      {
        heading: "Showing unknown balances as unknown",
        body: "A balance that fails to load or is too old shows as unknown, with its age, and Maps doesn't say you're ready. A reload that's paid but not yet credited isn't counted either, because a gantry only sees what the provider has confirmed.",
        imageLabel: "Toll readiness with one stale balance and one provider not responding, shown as unknown rather than zero",
        aspect: "portrait",
        image: `${GMAPS_TOLLS}/stale-balance-light.png`,
        imageDark: `${GMAPS_TOLLS}/stale-balance.png`,
      },
    ],
    solution: {
      body: "Thirty-two screens per platform in iOS HIG and Android Material 3, light and dark, across seven wired flows: route and breakdown, shortfall and reload, connecting RFID, managing accounts, reload recovery, edge states and offline fallback. Each state that could mislead has its own screen, and Start stays available.",
      gallery: [
        {
          label: "Route results",
          caption: "Each route shows a peso estimate, so routes compare on cost as well as time.",
          aspect: "portrait",
          image: `${GMAPS_TOLLS}/route-results-light.png`,
          imageDark: `${GMAPS_TOLLS}/route-results.png`,
        },
        {
          label: "Paid, waiting for the provider",
          caption: "A pending credit sits on its own line and isn't usable until Autosweep confirms it.",
          aspect: "portrait",
          image: `${GMAPS_TOLLS}/reload-pending-light.png`,
          imageDark: `${GMAPS_TOLLS}/reload-pending.png`,
        },
        {
          label: "Partial estimate",
          caption: "An unverified section (TPLEX Extension) is named, and the total is shown as a minimum.",
          aspect: "portrait",
          image: `${GMAPS_TOLLS}/data-incomplete-light.png`,
          imageDark: `${GMAPS_TOLLS}/data-incomplete.png`,
        },
        {
          label: "Start anyway",
          caption: "Starting with a shortfall names the affected plazas and offers a reload, then stays quiet.",
          aspect: "portrait",
          image: `${GMAPS_TOLLS}/start-shortfall-light.png`,
          imageDark: `${GMAPS_TOLLS}/start-shortfall.png`,
        },
      ],
    },
    outcome: {
      summary:
        "An untested concept with a six-task driver test plan ready to run. The estimate is mostly a data question. Reading balances inside Maps would need agreements with MPTC and SMC; without them, Maps can still show the estimate and hand off to the provider's app.",
    },
  },
  {
    slug: "coffee-bean-swirl-rewards",
    title: "The Coffee Bean & Tea Leaf: Swirl Rewards App",
    role: "Product Designer (independent concept)",
    timeframe: "2026",
    category: "Mobile",
    tools: ["Figma", "Benchmarking", "Design tokens", "Material 3"],
    platforms: ["iOS", "Android"],
    summary:
      "A concept app that moves CBTL Philippines' Swirl Rewards card from a desktop web form to the phone: points, pay, order ahead and e-stamps.",
    coverLabel: "Swirl Rewards Home: points balance with its peso value, quick actions, e-stamp tracker and a floating dock with Pay",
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
      "Turned the published program rules (₱195 card, 5 points per ₱100, 1 point = ₱1, 16 + 4 holiday stamps) into screens.",
      "Benchmarked the Starbucks® PH app and kept its structure where Swirl's program works the same way.",
      "Designed iOS and Android (Material 3) screens, wired into prototypes whose totals update through Figma variables.",
      "Built the order flow from the 2026 CBTL menu, with its real sizes, milk swaps and add-ons.",
    ],
    problem: [
      "A Swirl Rewards Card is a ₱195 plastic card bought at the counter. Members register it on a desktop web portal, and checking points means opening that website. The card can't reload, pay or order, and holiday stamp promos run on paper.",
      "Many members also use the Starbucks® PH app, so they already expect more. This is an independent concept, not client work; balances, cards and stores are sample data.",
    ],
    process: [
      {
        heading: "Replacing the web portal",
        body: "Today's experience is a login form and a 20-field registration page. The app replaces both: linking a card takes the card number and a PIN, because the member already has an app account.",
        imageLabel: "Simplified redraw of the current Swirl Rewards web portal login",
        aspect: "video",
        image: `${SWIRL}/before-web-portal.png`,
      },
      {
        heading: "Points with a peso value",
        body: "Since 1 point equals ₱1, the balance always shows its peso value: 148 pts = ₱148. A reward you can't afford yet shows how many points you still need, instead of a greyed-out button.",
        imageLabel: "Rewards screen: points card and reward cards with Use buttons",
        aspect: "portrait",
        image: `${SWIRL}/rewards.png`,
        imageDark: `${SWIRL}/rewards-dark.png`,
      },
      {
        heading: "Holiday stamps you can track",
        body: "The Giving Collection needs 16 regular and 4 holiday stamps before January 10. The tracker shows both counts, a countdown and the four rewards, so members know which one they're working toward.",
        imageLabel: "The Giving Collection e-stamp tracker with progress, stamp grid and countdown",
        aspect: "portrait",
        image: `${SWIRL}/e-stamps.png`,
        imageDark: `${SWIRL}/e-stamps-dark.png`,
      },
      {
        heading: "One bag line per customization",
        body: "Ordering for two often means the same drink made two ways, like a Mocha with oat milk and one with soy. Each version gets its own bag line with a summary, a quantity stepper and Edit.",
        imageLabel: "Bag with two Mocha Ice Blended lines, one with oat milk and one with soy, each with Edit and a quantity stepper",
        aspect: "portrait",
        image: `${SWIRL}/bag-multi.png`,
        imageDark: `${SWIRL}/bag-multi-dark.png`,
      },
    ],
    solution: {
      body: "Fifteen iOS screens and an Android set in Material 3, sharing one plum-and-cream system taken from the CBTL website. Each drink shows the points and stamps it earns before you pay. Pay has its own button in the floating dock, one tap from any screen.",
      gallery: [
        {
          label: "Order ahead",
          caption: "The 2026 menu by category, the pickup store at the top, and a bag that stays in view.",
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
          caption: "The same system in Material 3, with a floating toolbar and a docked Pay button.",
          aspect: "portrait",
          image: `${SWIRL}/android-home.png`,
          imageDark: `${SWIRL}/android-home-dark.png`,
          device: "android",
        },
      ],
    },
    outcome: {
      summary:
        "A concept, so there are no usage numbers. It shows that every program rule has a place on screen, and that a member can check points, pay, order and track stamps without the web portal. The next step is a test with members, timing card linking and getting to the barcode.",
    },
  },
  {
    slug: "extractify-document-ai",
    title: "Extractify: Document AI",
    role: "Lead Product Designer",
    timeframe: "2025 – 2026",
    category: "AI Products",
    tools: ["Figma", "FigJam", "Dovetail", "Linear", "React"],
    platforms: ["Web (Desktop & Responsive)"],
    summary:
      "A document AI platform for finance teams: DocOps extraction and review, Client AP approvals, and Autonomous AR on shared evidence.",
    coverLabel: "Extractify operations dashboard: queue health, pipeline status, and work that needs attention",
    websiteUrl: "https://extractify-case-study.merneldesign.dev",
    figmaFileUrl: "https://www.figma.com/design/SobYu7NSNFoKXgdj1DXPQN/Extractify",
    cover: `${EXTRACTIFY}/dashboard-light.png`,
    coverDark: `${EXTRACTIFY}/dashboard.png`,
    tone: 3,
    featured: true,
    tint: "blue",
    band: {
      media: "browser",
      images: [{ src: `${EXTRACTIFY}/dashboard-light.png`, srcDark: `${EXTRACTIFY}/dashboard.png`, label: "Extractify operations dashboard: queue health, pipeline status, and work that needs attention" }],
      highlight: { label: "What I designed", value: "DocOps triage, explainable review, Client AP governance, and Autonomous AR" },
    },
    contribution: [
      "Reconstructed an NDA-safe enterprise document AI suite around real Philippine financial forms: Sales Invoices, Official Receipts, Statements of Account, Purchase Orders, Bills of Lading, and BIR Form 2307.",
      "Designed the DocOps triage queue, keyboard-first 4-pane review workspace, rule engine, and shared quality analytics so human verification stays fast and auditable.",
      "Extended the same evidence-and-rule pattern across two downstream portals: Client AP (3-way match exceptions and policy governance) and Autonomous AR (collections, PDCs, cash application, and bilateral netting).",
      "Refined the visual system into a restrained ledger palette in light and dark mode—with tabular figures, high-contrast hierarchy, and a live interactive React prototype.",
    ],
    problem: [
      "Extractify is an NDA-safe reconstruction of a client platform: names, records, and proprietary rules are replaced, while the operational problem is real. Finance and BPO teams keyed thousands of invoices, receipts, SOAs, and BIR Form 2307 certificates into ERPs by hand each month, where a single mistyped TIN or missing BIR EOPT detail could break reconciliation.",
      "OCR automation already existed, but teams did not trust it—and every handoff after extraction split into emails and spreadsheets across DocOps reviewers, client AP controllers, and AR collections. The real design problem was not making AI look automatic; it was keeping the model's limits, source evidence, and governing business rule visible at the exact moment a person signs off.",
    ],
    process: [
      {
        heading: "Turning a document table into a work queue",
        body: "Operators decide what matters before opening a file: what's waiting, why it stopped, who owns it, and how close it is to SLA. Saved views, layered filters, bulk assignment, and intake countering—catching missing BIR EOPT fields and duplicates early—turn a flat table into a triage queue.",
        imageLabel: "Extractify document queue with saved views, layered filters, bulk actions, and confidence states",
        image: `${EXTRACTIFY}/documents-light.png`,
        imageDark: `${EXTRACTIFY}/documents.png`,
      },
      {
        heading: "Putting source evidence next to the rule",
        body: "Black-box extraction fails audit trust when reviewers cannot see why a value was flagged. The 4-pane workspace pairs the page rail, clickable OCR boxes, extracted fields, and rule inspector side by side. Keyboard shortcuts jump to low-confidence checks, and Verify unlocks once every flag is resolved.",
        imageLabel: "Extractify review workspace with source document, explainable field checks, rules, and activity",
        image: `${EXTRACTIFY}/review-light.png`,
        imageDark: `${EXTRACTIFY}/review.png`,
      },
      {
        heading: "A calmer ledger system and shared analytics",
        body: "Finance teams read dense numbers all day, so the visual overhaul trades SaaS indigo for ledger paper, dark graphite, Deep Audit Cobalt focus states, and tabular monospace figures. Shared analytics replace personal stats so leads compare first-pass verification, exceptions, queue age, and reviewer throughput without spreadsheets.",
        imageLabel: "Extractify analytics overview with quality, exception, queue-age, and reviewer signals",
        image: `${EXTRACTIFY}/performance-light.png`,
        imageDark: `${EXTRACTIFY}/performance.png`,
      },
      {
        heading: "Extending the same trust model to Client AP",
        body: "Extraction is only half the check; client controllers still own 3-way match variances, tier ceilings, and tax rules. Client AP reuses the same evidence pattern so approvers resolve variances in context while policy owners edit live tolerances and sign off on versioned rule changes.",
        imageLabel: "Extractify Client AP policy and rules screen with editable tolerance thresholds, tax codes, and rule governance",
        image: `${EXTRACTIFY}/client-policy-light.png`,
        imageDark: `${EXTRACTIFY}/client-policy.png`,
      },
      {
        heading: "Closing the loop with Autonomous AR and netting",
        body: "Receivables fail for the same reason payables do: scattered evidence. Autonomous AR brings collections, post-dated checks, cash application with BIR 2307 credits, and bilateral AR–AP netting into one view—showing exact mutual offsets, net cash transfers, and BIR gross withholding impact before both ledgers post.",
        imageLabel: "Extractify Autonomous AR bilateral netting proposal calculating undisputed receivables against controlled payables",
        image: `${EXTRACTIFY}/ar-netting-light.png`,
        imageDark: `${EXTRACTIFY}/ar-netting.png`,
      },
    ],
    solution: {
      body: "One coherent architecture connects all three portals. Intake filters out bad scans and duplicates early; DocOps routes exceptions by confidence, owner, and SLA into an explainable 4-pane workspace; Client AP governs match overrides and live policy thresholds; and Autonomous AR reconciles incoming cheques, 2307 certificates, and bilateral netting. The live prototype includes a persona switcher so reviewers can walk through all three roles end to end.",
      gallery: [
        {
          label: "Extractify operations dashboard",
          caption: "Urgent work, pipeline health, recent activity, SLA risk, and each reviewer's next task on one screen.",
          image: `${EXTRACTIFY}/dashboard-light.png`,
          imageDark: `${EXTRACTIFY}/dashboard.png`,
        },
        {
          label: "Client AP exception queue",
          caption: "Scoped approval view for client controllers handling 3-way match variances, EWT holds, and tier ceilings.",
          image: `${EXTRACTIFY}/client-ap-light.png`,
          imageDark: `${EXTRACTIFY}/client-ap.png`,
        },
        {
          label: "Autonomous AR cash application",
          caption: "Remittance matching across open invoices with cheque evidence, BIR 2307 withholding checks, and live customer credit position.",
          image: `${EXTRACTIFY}/ar-cash-app-light.png`,
          imageDark: `${EXTRACTIFY}/ar-cash-app.png`,
        },
        {
          label: "Extractify sign-in",
          caption: "Password and single sign-on for connected organizations.",
          image: `${EXTRACTIFY}/login-light.png`,
          imageDark: `${EXTRACTIFY}/login.png`,
        },
      ],
    },
    outcome: {
      summary:
        "Built as a fully interactive three-portal prototype rather than static mockups, so product, engineering, and finance stakeholders can test every workflow directly—from keyboard field confirmation and BIR EOPT countering to NetSuite reconnection, Client AP policy updates, and bilateral AR ↔ AP netting. Automation becomes easier to trust when every team works from the same visible evidence, rules, and audit trail.",
    },
  },
  {
    slug: "em-tee-design-system",
    title: "em-tee: Brand & Design System",
    role: "Designer (own practice)",
    timeframe: "2026",
    category: "Design Systems",
    tools: ["Claude Code", "HTML & CSS", "Design tokens"],
    platforms: ["Web"],
    summary:
      "The brand for my design practice, and a two-layer design system: a base for any client, with em-tee's look on top.",
    coverLabel: "em-tee home page: \"Digital design, from the first idea to the working site.\"",
    websiteUrl: EM_TEE_LIVE ? EM_TEE_URL : undefined,
    cover: `${EM_TEE}/home.png`,
    coverDark: `${EM_TEE}/home-dark.png`,
    tone: 1,
    featured: false,
    tint: "violet",
    problem: [
      "em-tee is for web design and development, branding, multimedia, digital transformation and app concepts. Each client brings a different brand. Starting from an empty file repeats work, and starting from the last client's file carries their look into the next one.",
      "I worked on it with Claude Code, and early versions looked generated: a darker line under every button, and spacing and corners that didn't belong together. I wanted a system that holds up without those habits.",
    ],
    process: [
      {
        heading: "A hyphen that becomes the crossbar",
        body: "The hyphen in em-tee runs into the t and becomes its crossbar. In the small mark the same bar curves down into the m. I marked up a draft to point at the arches of the m and the t as one shape, and that became the logo.",
        imageLabel: "The em-tee wordmark on plum, beside the small mark made from the m, the hyphen and the t",
        image: `${EM_TEE}/logo.png`,
        imageDark: `${EM_TEE}/logo-dark.png`,
      },
      {
        heading: "An animation where the letters stay solid",
        body: "The animation shows how the mark is made: the hyphen joins the t, the letters close up, and the e's step back. One version faded part of the m, which made the change harder to follow. Now the m, the hyphen and the t never fade.",
        imageLabel: "Four moments of the logo animation, from \"em-tee\" with a hyphen to the joined mark between faded e's",
        image: `${EM_TEE}/logo-motion.png`,
        imageDark: `${EM_TEE}/logo-motion-dark.png`,
      },
      {
        heading: "Checking the logo on everyday objects",
        body: "To see where the logo rules hold, I placed it on concept mockups: stationery, clothing, mugs, vehicles and signs. The photos are generated blanks with the real logo file on top. Each one follows the same rules: one color, clear space around it, and the small mark where the full name won't fit.",
        imageLabel: "A person on a wet street at dusk holding a plum umbrella with the white em-tee wordmark",
        image: `${EM_TEE}/brand/photos/umbrella.jpg`,
      },
      {
        heading: "Buttons without the extra line",
        body: "The dark edge under each button went first. After that, sizes, spacing and corner radius were set again as one group. Type shows how important a button is, and size depends on where it sits.",
        imageLabel: "em-tee buttons: four types in each state, and three sizes",
        image: `${EM_TEE}/buttons.png`,
        imageDark: `${EM_TEE}/buttons-dark.png`,
      },
      {
        heading: "Splitting the base from the brand",
        body: "The base holds spacing, components, icons, loading and error states, and accessibility rules. It has no colors, fonts or names. The brand adds those. I tested the split with a plain grey brand: the same components, and nothing of em-tee left in them.",
        imageLabel: "The same cards and list in the plain starter brand and in em-tee",
        image: `${EM_TEE}/two-brands.png`,
        imageDark: `${EM_TEE}/two-brands-dark.png`,
      },
    ],
    solution: {
      body: "One small script joins the base and a brand into written rules, a live component page and website pages. If a color is missing, or text would be too faint to read, it stops and names the color.",
      gallery: [
        { label: "Cards and lists", caption: "Cards are for objects and tasks, and everything else sits in the open.", image: `${EM_TEE}/cards-light.png`, imageDark: `${EM_TEE}/cards-dark.png` },
        { label: "Icons", caption: "35 icons, each drawn in combined, outline and solid styles.", image: `${EM_TEE}/icons.png`, imageDark: `${EM_TEE}/icons-dark.png` },
        { label: "Illustration", caption: "The bar from the logo runs through each picture, and green marks what it is about.", image: `${EM_TEE}/illustration.png`, imageDark: `${EM_TEE}/illustration-dark.png` },
        { label: "Website sections", caption: "Services as rows: what each one does, and what the client gets.", image: `${EM_TEE}/services.png`, imageDark: `${EM_TEE}/services-dark.png` },
        { label: "Stationery", caption: "The wordmark on the plum front and the bar from the logo on the back.", image: `${EM_TEE}/brand/photos/business-cards.jpg` },
        { label: "Welcome kit", caption: "One logo per object, in plum or white.", image: `${EM_TEE}/brand/photos/welcome-kit.jpg` },
      ],
    },
    outcome: {
      summary:
        "em-tee's own website is built from the system. A new client project starts by copying the plain brand and adding the client's colors, fonts and logo. No client has used it yet. A Figma library and ready-made app components are the next pieces.",
      metrics: [
        { label: "layers: a shared base and a brand", value: "2" },
        { label: "color pairs checked for contrast, in light and dark", value: "37" },
        { label: "icons, each in three styles", value: "35" },
      ],
    },
  },
  {
    slug: "maybahaba-flood-reports",
    title: "MayBahaBa: Flood Reports",
    role: "Product Designer (solo project)",
    timeframe: "2026",
    category: "Mobile",
    tools: ["Figma", "Next.js", "Supabase"],
    summary:
      "A free flood-condition app for Metro Manila motorists with one rule: never say a road is clear when nobody knows.",
    coverLabel: "MayBahaBa on a phone: search, the answer card, and the report flow",
    cover: `${MAYBAHABA}/cover-light.png`,
    coverDark: `${MAYBAHABA}/cover.png`,
    tone: 1,
    featured: false,
    tint: "blue",
    band: {
      media: "image",
      images: [{ src: `${MAYBAHABA}/cover-light.png`, srcDark: `${MAYBAHABA}/cover.png`, label: "MayBahaBa on a phone: search, the answer card, and the report flow" }],
      highlight: { label: "Design rule", value: "Missing data is never shown as safe. A report stops counting as current after 3 hours." },
    },
    problem: [
      "During heavy rain, drivers piece together Facebook posts, group chats and radio reports to pick a route. The question they need answered is narrower: may baha ba sa dadaanan ko?",
      "The risk in a crowdsourced map is the empty state: with no reports, it can seem to say the road is clear. The app also had to cost nothing to run and work without accounts, since a sign-up wall would stop people reporting.",
    ],
    process: [
      {
        heading: "One question, one answer card",
        body: "People check before pulling out of a parking space, often one-handed. The home screen is one search field with two shortcuts, my location or a pin, and the result is a single card. Depth uses the words people say: gutter deep, bukong-bukong, tuhod, baywang, hindi madaanan.",
        imageLabel: "MayBahaBa search screen and the resulting flood condition card",
        image: `${MAYBAHABA}/search-to-answer-light.png`,
        imageDark: `${MAYBAHABA}/search-to-answer.png`,
      },
      {
        heading: "The empty state",
        body: "The empty state never says a road is passable. It says no one has reported there, and that this doesn't mean there's no flood. Reports go stale after three hours and expire after six, so an old sighting stops answering a question about now. Wherever the app can't vouch for the road right now, it uses a hatched fill, the usual chart mark for missing data, and says why in words.",
        imageLabel: "No recent report at a point, and a report older than three hours, both drawn with a hatched fill",
        image: `${MAYBAHABA}/honesty-light.png`,
        imageDark: `${MAYBAHABA}/honesty.png`,
      },
      {
        heading: "Two separate checks",
        body: "\"May baha pa ba?\" keeps a report current. \"Tama ba ito?\" asks whether it was right at all. Confirmations refresh a report, disputes lower its confidence and send it to a person for review, and anonymous taps never clear a warning on their own.",
        imageLabel: "The answer card and a detail of its two validation controls",
        image: `${MAYBAHABA}/validation-light.png`,
        imageDark: `${MAYBAHABA}/validation.png`,
      },
    ],
    solution: {
      body: "Search a street, barangay or city, or drop a pin, to get the nearest recent report: its depth, its age and how many people agree. Navigation hands off to Waze, Google Maps or OpenStreetMap. Reporting uses the same flow, with no account.",
      gallery: [
        {
          label: "The flood depth selector",
          caption: "A slider labeled with Filipino depth terms, a waterline against real vehicles, and the MMDA passability level.",
          image: `${MAYBAHABA}/depth-picker-light.png`,
          imageDark: `${MAYBAHABA}/depth-picker.png`,
        },
        {
          label: "Area summary and the report flow",
          caption: "A city search returns a ranked summary instead of a map full of pins, and reporting fits on one screen.",
          image: `${MAYBAHABA}/area-summary-light.png`,
          imageDark: `${MAYBAHABA}/area-summary.png`,
        },
      ],
    },
    outcome: {
      summary:
        "MayBahaBa is a working MVP. Missing data is never shown as safe, a report's age and accuracy are judged separately, and every service behind it was chosen so the app runs for free.",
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
      "The public website and volunteer-run admin of a Filipino furparent non-profit, from the homepage to event check-in.",
    coverLabel: "House of Retrievers PH hero: \"Good dogs. Good people. Greater Good.\"",
    websiteUrl: "https://www.houseofretrieversph.org/",
    cover: `${HOR}/hero.jpg`,
    tone: 2,
    featured: true,
    tint: "blue",
    band: {
      media: "image",
      images: [{ src: `${HOR}/hero.jpg`, label: "House of Retrievers PH hero: \"Good dogs. Good people. Greater Good.\"" }],
      highlight: { label: "The ask", value: "Join first as a member, volunteer or partner. Donations come second." },
    },
    problem: [
      "House of Retrievers PH turns a community of dog owners into volunteer outreach, care learning and fundraising gatherings. The name says where the group started, but any dog owner is welcome, and the site has to make that clear.",
      "Most non-profit sites center on a donate button; this group mostly needs people to show up. Behind the site, the same few volunteers handle sign-ups, payment checks, sponsor letters and the door, usually on a Saturday.",
    ],
    process: [
      {
        heading: "Headlines that turn",
        body: "Each section headline is a plain line in black followed by a clause in gold italic: Good dogs. Good people. Greater Good. The pattern moves a visitor from the breed to the cause four times down the page.",
        imageLabel: "Hero: the headline pattern, the shared promise card, and \"Join the pack\"",
        image: `${HOR}/hero.jpg`,
      },
      {
        heading: "Answering \"is this for me?\"",
        body: "\"More than a breed\" comes right after the hero, for owners of other dogs. None of the three pillars under it (outreach, better care, and gatherings that give back) is limited to retrievers. The logo shows two dogs, one golden and one black.",
        imageLabel: "\"More than a breed. A way to give back.\" above the first of three purpose pillars",
        image: `${HOR}/purpose-pillars.jpg`,
      },
      {
        heading: "A homepage that stays current",
        body: "Volunteers can't update a website between events, and a stale site looks abandoned. The homepage embeds the group's Instagram with post dates, so it's always as recent as the last post.",
        imageLabel: "\"Life with the retrievers\": the live Instagram feed with post dates",
        image: `${HOR}/from-the-pack.jpg`,
      },
      {
        heading: "An admin that opens on people",
        body: "The dashboard shows what needs attention today, then what's coming up. Each new member, partner or volunteer links to their record, and events show how full they are. On a phone, the sidebar becomes a full menu.",
        imageLabel: "Admin dashboard: \"Needs you\" follow-ups beside upcoming events and capacity",
        image: `${HOR}/admin-dashboard.jpg`,
      },
      {
        heading: "Sponsors, one event at a time",
        body: "Sponsors commit per event, so brands sit in a directory and get invited to each event. The brand tracker records each reply and what they're giving. Only brands that said yes appear on the public site.",
        imageLabel: "Brand tracker: per-event invites, replies and giving, with two unsaved changes",
        image: `${HOR}/admin-brand-tracker.jpg`,
      },
      {
        heading: "Check-in that greets guests by name",
        body: "Volunteers scan the QR code from a guest's confirmation, type the code, or search by name. Check-in greets the guest by name with their dog's photo, and a display screen shows the same welcome to everyone arriving.",
        imageLabel: "Check-in: the welcome card for a guest and their dog after a scan",
        image: `${HOR}/admin-checkin-welcome.jpg`,
      },
    ],
    solution: {
      body: "The site asks people to join first, as a member, volunteer or partner. Donations are a smaller second ask. The admin handles everything after someone says yes: registrations, payment checks, guest and brand replies, team chat and check-in.",
      gallery: [
        {
          label: "Three ways in",
          caption: "Member, volunteer or partner, with Support the pack below as the smaller ask.",
          image: `${HOR}/ways-to-join.jpg`,
        },
        {
          label: "The closing invitation",
          caption: "The last line on the page: \"There’s always room for one more pawsome pawmily.\"",
          image: `${HOR}/closing-invite.jpg`,
        },
        {
          label: "Registrations",
          caption: "Every registrant, their dog, ticket and payment, with receipts waiting for a check at the top.",
          image: `${HOR}/admin-registrations.jpg`,
        },
        {
          label: "Guest tracker",
          caption: "Invited guests, their replies and whether they appear on the event page.",
          image: `${HOR}/admin-guest-tracker.jpg`,
        },
        {
          label: "Team chat",
          caption: "One chat for the admin team, open from any page.",
          image: `${HOR}/admin-team-chat.jpg`,
        },
        {
          label: "Check-in display screen",
          caption: "The welcome on a screen at the venue, with recent arrivals and the count.",
          image: `${HOR}/admin-checkin-display.jpg`,
        },
        {
          label: "Admin dashboard on a phone",
          caption: "The same dashboard in one column, for admins on a phone.",
          aspect: "portrait",
          image: `${HOR}/admin-dashboard-phone.jpg`,
        },
        {
          label: "Check-in welcome on a phone",
          caption: "Check-in works from a volunteer's phone: scan, welcome, next guest.",
          aspect: "portrait",
          image: `${HOR}/admin-checkin-welcome-phone.jpg`,
        },
      ],
    },
    outcome: {
      summary:
        "The site asks for time before money, names a beneficiary for every gathering, and treats the breed in its name as history rather than a requirement. The admin gives the volunteers one place to run events, from a desk or at the gate.",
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
      "A community app for House of Retrievers PH members: announcements, events, dog profiles, and where donations go.",
    coverLabel: "My ComPAWnion app concept: a welcoming House of Retrievers PH community experience",
    coverAspect: "portrait",
    cover: `${HOR_APP}/app-home.png`,
    tone: 2,
    featured: false,
    problem: [
      "Members of House of Retrievers PH follow announcements, events, dog profiles, beneficiary stories and transparency updates. Before the app, these lived in different places.",
      "The app had to be useful in an ordinary week, not only during a fundraiser: personal for a member's dogs, social for the group, and clear about where contributions go.",
    ],
    process: [
      {
        heading: "A home screen for members",
        body: "Home opens on announcements and upcoming events, then shows where a member can help, so it's clear what's new and what's next.",
        imageLabel: "My ComPAWnion home and announcements experience for everyday member updates",
        aspect: "portrait",
        image: `${HOR_APP}/app-home.png`,
      },
      {
        heading: "Events, from invitation to photos",
        body: "A member can read an invitation, see who the event is for, join the waitlist when it's full, and come back afterwards for the photos and what the event raised.",
        imageLabel: "Event listing, event detail, attendance states, and photo album direction",
        aspect: "portrait",
        image: `${HOR_APP}/app-event.png`,
      },
      {
        heading: "Profiles and transparency",
        body: "Members introduce themselves and add their dogs. Beneficiary pages and transparency reports show where the support goes after each event.",
        imageLabel: "Member and dog profiles alongside beneficiaries and transparency reporting",
        aspect: "video",
        image: `${HOR_APP}/app-profile.png`,
      },
    ],
    solution: {
      body: "Announcements, events, profiles, community rooms and beneficiary updates in one app, with the same design across web, iOS, Android and iPadOS.",
      gallery: [
        {
          label: "The community loop",
          caption: "Home, community, events and profiles, each a tap from the others.",
          aspect: "portrait",
          image: `${HOR_APP}/app-community.png`,
        },
        {
          label: "Care you can follow through",
          caption: "Beneficiary stories and transparency reports link each gathering to where its support went.",
          aspect: "portrait",
          image: `${HOR_APP}/app-transparency.png`,
        },
      ],
    },
    outcome: {
      summary:
        "Members can find their next event, keep their dogs' profiles, and see what each initiative supports, in one place.",
    },
  },
  {
    slug: "e-portal-employee-portal",
    title: "E-Portal: Employee Portal",
    role: "Designer & Developer",
    timeframe: "2022",
    category: "Enterprise SaaS",
    tools: ["Figma", "MongoDB", "Express", "React", "Node.js"],
    platforms: ["Web", "Mobile web"],
    summary:
      "An in-house portal for attendance, leave, claims, reviews and documents, with one request flow for employees, managers and HR.",
    coverLabel: "E-Portal home: a ranked \"Needs your attention\" card beside the time clock and profile",
    cover: `${EPORTAL}/dashboard.png`,
    tone: 1,
    featured: false,
    tint: "green",
    contribution: [
      "Scoped the portal with HR around four everyday questions for employees, managers and HR admins.",
      "Designed the information architecture, the permission matrix and a component library in light and dark.",
      "Designed five end-to-end journeys in Figma, from attendance correction to certificate of employment.",
      "Built the portal on the MERN stack (MongoDB, Express, React, Node.js).",
    ],
    problem: [
      "In 2022 Actimai ran its people processes on spreadsheets, chat and email. A missed time-out, a leave request and a taxi receipt each took a different path, and nobody could see where a request stood.",
      "Suites like Workday and Sprout HR are built and priced for larger companies, so Actimai wanted its own. I designed and built it. It appears here as E-Portal for MERN Tech, Inc., a fictional brand; every person and record is an example.",
    ],
    process: [
      {
        heading: "Starting from what needs you today",
        body: "Home lists what needs you first, each item with one action: fix a missing time-out, add a receipt, start a peer review. Balances, requests and the team calendar come after, with the time clock on the right.",
        imageLabel: "E-Portal employee home with the attention card, time clock and profile summary",
        image: `${EPORTAL}/dashboard.png`,
      },
      {
        heading: "One request model",
        body: "Corrections, leave, overtime and claims share one set of statuses, from Draft to Withdrawn. Every form keeps the original record, previews the result and names the approver. A missing punch shows as an incomplete log, never as an absence.",
        imageLabel: "Attendance correction drawer showing the original log, the proposed time-out and the approver",
        image: `${EPORTAL}/attendance-correction.png`,
      },
      {
        heading: "Approvals with team coverage",
        body: "Approval is a permission HR grants, and nobody approves their own request. A leave request shows team coverage for each day, so a manager can see who is still available before deciding.",
        imageLabel: "Manager approvals inbox with a leave request and its team coverage grid",
        image: `${EPORTAL}/approvals-leave.png`,
      },
      {
        heading: "Claims that start from the receipt",
        body: "Employees upload the receipt first, and the portal fills in vendor, amount and date with a confidence level for each. Fields it can't read stay empty and are flagged. Approved and paid are separate states.",
        imageLabel: "Reimbursement review with fields extracted from an uploaded receipt and their confidence",
        image: `${EPORTAL}/reimbursement-review.png`,
      },
      {
        heading: "An HR console that opens on problems",
        body: "The HR console starts with what needs fixing: documents waiting, uploads to verify, a peer group too small for anonymous reviews, a team with no approver. Delegations are time-boxed, and every change is logged.",
        imageLabel: "HR admin console with waiting work, privacy and routing gaps, and active delegations",
        image: `${EPORTAL}/hr-console.png`,
      },
    ],
    solution: {
      body: "Attendance, leave, reimbursements, reviews, documents and the company directory in one place. Each role has its own starting point, and every request follows the same path from draft to decision.",
      gallery: [
        {
          label: "My requests",
          caption: "Every request in one list, with its status, a timeline and the next step.",
          image: `${EPORTAL}/my-requests.png`,
        },
        {
          label: "Peer review",
          caption: "Peer reviews save as drafts, and anonymity is promised only when the group is large enough.",
          image: `${EPORTAL}/peer-review.png`,
        },
        {
          label: "Org chart",
          caption: "An org chart where large teams collapse. Personnel documents never appear here.",
          image: `${EPORTAL}/org-chart.png`,
        },
        {
          label: "Mobile time clock",
          caption: "On a phone, the time clock and the to-do list come first, with Time out within thumb reach.",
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
        "E-Portal gave Actimai its own portal in place of spreadsheets and chat threads, with one path and one status for each request. It's also where I learned to design the rules behind the screens: who can see, change or approve each record.",
    },
  },
];

export function getCaseStudyBySlug(slug: string) {
  return caseStudies.find((project) => project.slug === slug);
}
