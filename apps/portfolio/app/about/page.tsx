import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ChevronDown, Download, Mail } from "lucide-react";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { Avatar } from "@/components/ui/avatar";
import { ButtonLink } from "@/components/ui/button";
import { DailyTools, TOOL_COUNT, ToolsGrid } from "@/components/sections/tools-grid";
import { ContactBand } from "@/components/sections/contact-band";
import { EMPLOYERS, SKILLS } from "@/lib/content";
import { CV_URL, EMAIL } from "@/lib/site";
import { cn } from "@/lib/utils";

const DESCRIPTION =
  "10+ years in tech, the last several focused on product design for enterprise SaaS and AI tools. I work closely with engineers, so what gets built matches the design.";

export const metadata: Metadata = {
  title: "About — Mernel Tusoy",
  description: DESCRIPTION,
};

// Running copy is capped to a comfortable reading measure; rows and the overview use the full width.
const PROSE = "max-w-measure";
const OVERLINE = "text-overline uppercase";

/** Quick facts under the headline. Each restates something the page or the owner's CV already says. */
const FACTS = [
  { label: "Experience", value: "10+ years in tech" },
  { label: "Focus", value: "Enterprise, SaaS & AI" },
  { label: "Based in", value: "Philippines · GMT+8" },
  { label: "Open to", value: "Remote & relocation" },
];

type Work = { title: string; meta: string; highlight: string; body: string; caseStudy?: { href: string; label: string } };

type Chapter = {
  id: string;
  years: string;
  title: string;
  /** Rough length in years, used only for the proportions of the overview bar. */
  span: number;
  /** Overview bar colour, oldest quietest. */
  bar: string;
  story: string[];
  /** Employer names from EMPLOYERS, oldest first. */
  employers: string[];
  work?: Work;
  quote?: { text: string; by: string; after: string };
};

/** The owner's career, told in the order it happened. Copy comes from the previous About page and the CV. */
const CHAPTERS: Chapter[] = [
  {
    id: "chapter-1",
    years: "2014 – 2018",
    title: "Designing for the web",
    span: 5,
    bar: "bg-border-strong",
    story: ["Web designer, then graphic artist, then UI/UX designer. I've also kept a freelance practice running since 2014."],
    employers: ["Medilink Network Inc.", "TalentSource Inc.", "MobileGroup Inc.", "HelloMedia Inc."],
    work: {
      title: "Cinema booking",
      meta: "MobileGroup · 2017",
      highlight: "Three cinema chains, one coherent booking flow",
      body: "Search, showtimes, seat selection, and payment for SM Cinema, Robinsons Movieworld, and Shang Cineplex. Each chain had its own business rules and seat layouts, and one booking flow had to work for all of them.",
    },
  },
  {
    id: "chapter-2",
    years: "2019 – 2021",
    title: "Back into development",
    span: 2.5,
    bar: "bg-text-tertiary",
    story: [
      "In 2019 I went back into development. That last turn is the one that mattered.",
      "I'd already been designing for a couple of years, so going back to building meant finding out exactly what a design file leaves unanswered. Every state and edge case I'd been handing over and quietly hoping someone would resolve.",
    ],
    employers: ["Affinity Express Inc.", "IBM"],
    work: {
      title: "IBM learning portals",
      meta: "IBM · 2019 – 2021",
      highlight: "~30% less content development time",
      body: "Learning portals for IBM employees. Dense course requirements turned into pages people could find their way through, built in React, Moodle, and WordPress with WCAG applied in the code. I built custom editor blocks so non-technical staff could update pages without a developer, cutting content development time by roughly 30%.",
    },
  },
  {
    id: "chapter-3",
    years: "2021 – 2026",
    title: "Product design",
    span: 4.5,
    bar: "bg-action-primary",
    story: [
      "Then I came back to design, and I haven't designed the same way since.",
      "Ten-plus years in software, and product design is where all of it finally sits in one place: the research, the systems, the interface, and the part where it actually gets built.",
    ],
    employers: ["Actimai Philippines, Inc."],
    quote: {
      text: "I'm reliable to work with because when something blocks on their end, I adjust.",
      by: "A QA engineer I worked with",
      after:
        "That's most of it. I don't treat a constraint as a betrayal of the design. Sometimes the build comes back close to what I drew rather than identical, and if the behavior is right, close is fine. I've been the person on the other end of that conversation. It changes what you fight for.",
    },
    work: {
      title: "AI document processing",
      meta: "Actimai · 2021 – 2026",
      highlight: "Cron scheduling, rebuilt around a calendar people already understand",
      body: "Almost five years as the only designer on an enterprise platform spanning three portals: research, information architecture, workflow design, the design system, usability testing, and handoff. The platform needed scheduled document runs, and the logic underneath was cron, which only engineers can read. I found that Apple Calendar had the clearest mental model and rebuilt that logic into something an operations user could set up without thinking about cron at all.",
      caseStudy: { href: "/case-studies/extractify-document-ai", label: "Extractify: Document AI case study" },
    },
  },
];

/** The timeline's spine dot. A filled accent dot for chapters that happened, a hollow one for "Next". */
function Dot({ open }: { open?: boolean }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "absolute -left-px top-100 size-icon-sm -translate-x-1/2 rounded-pill ring-strong ring-background-canvas",
        open ? "border-strong border-text-tertiary bg-background-canvas" : "bg-action-primary",
      )}
    />
  );
}

function ChapterBlock({ chapter, index }: { chapter: Chapter; index: number }) {
  const jobs = chapter.employers.map((name) => EMPLOYERS.find((e) => e.name === name)).filter((e) => e !== undefined);
  return (
    <li id={chapter.id} className="scroll-mt-1600 lg:grid lg:grid-cols-heading-start">
      <div className="pb-200 lg:pb-0 lg:pr-500">
        <p className={`${OVERLINE} text-text-link`}>Chapter {String(index + 1).padStart(2, "0")}</p>
        <p className="mt-75 font-display text-h2 font-bold text-text-primary">{chapter.years}</p>
      </div>

      <div className="relative border-l-strong border-border-strong pb-1000 pl-400 sm:pl-600">
        <Dot />
        <h3 className="font-display text-h3 font-bold text-text-primary">{chapter.title}</h3>
        <div className={`mt-200 space-y-150 ${PROSE}`}>
          {chapter.story.map((p) => (
            <p key={p} className="text-body-lg text-text-secondary">
              {p}
            </p>
          ))}
        </div>

        {chapter.quote && (
          <figure className={`mt-400 ${PROSE}`}>
            <blockquote className="font-display text-h3 font-semibold text-text-primary">{chapter.quote.text}</blockquote>
            <figcaption className="mt-100 text-body-sm text-text-tertiary">{chapter.quote.by}</figcaption>
            <p className="mt-200 text-body text-text-secondary">{chapter.quote.after}</p>
          </figure>
        )}

        <ul className="mt-400 border-t border-border-default" aria-label={`Roles, ${chapter.years}`}>
          {jobs.map((e) => (
            <li
              key={e.name}
              className="flex flex-col gap-25 border-b border-border-default py-150 sm:flex-row sm:items-baseline sm:gap-300"
            >
              <span className="text-body font-semibold text-text-primary sm:w-1/3">{e.name}</span>
              <span className="text-body-sm text-text-secondary sm:flex-1">{e.role}</span>
              <span className="text-body-sm text-text-tertiary">{e.years}</span>
            </li>
          ))}
        </ul>

        {chapter.work && (
          <div className={`mt-500 ${PROSE}`}>
            <p className="text-caption text-text-tertiary">Selected work · {chapter.work.meta}</p>
            <h4 className="mt-50 font-display text-h4 font-bold text-text-primary">{chapter.work.title}</h4>
            <p className="mt-100 text-body-lg font-semibold text-text-primary">{chapter.work.highlight}</p>
            <p className="mt-150 text-body text-text-secondary">{chapter.work.body}</p>
            {chapter.work.caseStudy && (
              <Link
                href={chapter.work.caseStudy.href}
                className="focus-ring mt-200 inline-flex items-center gap-75 rounded-control text-body-sm font-semibold text-text-link hover:underline"
              >
                Read the {chapter.work.caseStudy.label} <ArrowRight aria-hidden="true" className="size-icon-sm" />
              </Link>
            )}
          </div>
        )}
      </div>
    </li>
  );
}

export default function AboutPage() {
  return (
    <>
      {/* Opening: the career in one line, then the facts a hiring manager looks for first. */}
      <Section className="pb-600 pt-800 sm:pb-800 sm:pt-1000">
        <div className="flex items-center gap-200">
          <Avatar
            src="/mernel-avatar-head.png"
            alt=""
            size={56}
            loading="eager"
            className="bg-action-accent-subtle ring ring-border-default"
          />
          <div>
            <p className="font-display text-body-lg font-bold text-text-primary">Mernel Tusoy</p>
            <p className="text-body-sm text-text-secondary">About</p>
          </div>
        </div>
        <h1 className="mt-400 text-balance font-display text-display font-bold text-text-primary">
          From web designer to product designer, by way of code.
        </h1>
        <p className={`mt-250 text-body-lg text-text-secondary ${PROSE}`}>{DESCRIPTION}</p>

        <div className="mt-500 flex flex-col gap-400 border-t border-border-default pt-300 lg:flex-row lg:items-end lg:justify-between">
          <dl className="grid grid-cols-2 gap-x-400 gap-y-250 sm:grid-cols-4">
            {FACTS.map((f) => (
              <div key={f.label}>
                <dt className="text-body-sm text-text-tertiary">{f.label}</dt>
                <dd className="mt-25 text-body font-semibold text-text-primary">{f.value}</dd>
              </div>
            ))}
          </dl>
          <div className="flex flex-wrap gap-100">
            <ButtonLink href={CV_URL} download>
              <Download aria-hidden="true" className="size-icon-sm" /> Download CV
            </ButtonLink>
            <ButtonLink href={`mailto:${EMAIL}`} variant="secondary">
              <Mail aria-hidden="true" className="size-icon-sm" /> Email me
            </ButtonLink>
          </div>
        </div>
      </Section>

      {/* Overview: the three chapters at a glance, sized by how long each lasted. Each one jumps to its chapter. */}
      <section aria-label="Career overview" className="bg-background-surface-subtle py-400">
        <Container>
          <ol className="flex flex-col gap-200 sm:flex-row sm:gap-50">
            {CHAPTERS.map((c) => (
              <li key={c.id} className="sm:min-w-0" style={{ flexGrow: c.span, flexBasis: 0 }}>
                <a href={`#${c.id}`} className="focus-ring group block rounded-control">
                  <span aria-hidden="true" className={cn("block h-100 rounded-pill", c.bar)} />
                  <span className="mt-100 block text-body-sm font-semibold text-text-primary group-hover:underline">
                    {c.title}
                  </span>
                  <span className="block text-caption text-text-secondary">{c.years}</span>
                </a>
              </li>
            ))}
          </ol>
          <p className="mt-200 text-caption text-text-secondary">
            {EMPLOYERS.length} teams since 2014, with a freelance practice running alongside.
          </p>
        </Container>
      </section>

      {/* The chapters, oldest first, on one spine. "Next" is what the owner is looking for. */}
      <Section aria-labelledby="career-heading">
        <h2 id="career-heading" className="sr-only">
          Career
        </h2>
        <ol>
          {CHAPTERS.map((c, i) => (
            <ChapterBlock key={c.id} chapter={c} index={i} />
          ))}
          <li id="next" className="scroll-mt-1600 lg:grid lg:grid-cols-heading-start">
            <div className="pb-200 lg:pb-0 lg:pr-500">
              <p className={`${OVERLINE} text-text-tertiary`}>Chapter {String(CHAPTERS.length + 1).padStart(2, "0")}</p>
              <p className="mt-75 font-display text-h2 font-bold text-text-tertiary">Next</p>
            </div>
            <div className="relative border-l-strong border-border-default pl-400 sm:pl-600">
              <Dot open />
              <h3 className="font-display text-h3 font-bold text-text-primary">What I&apos;m looking for</h3>
              <p className={`mt-200 text-body-lg text-text-secondary ${PROSE}`}>
                Enterprise or SaaS products with real complexity in them: multiple roles, real rules, workflows that
                people live inside for eight hours. I work best on a team where engineers are in the room early rather
                than at the end.
              </p>
            </div>
          </li>
        </ol>
      </Section>

      {/* Tools · Personal */}
      <Section className="border-t border-border-default">
        <div className="grid gap-600 lg:grid-cols-2 lg:gap-x-700">
          <div aria-labelledby="tools-heading">
            <h2 id="tools-heading" className="font-display text-h2 font-bold text-text-primary">
              Tools I use
            </h2>
            <h3 className={`mb-150 mt-300 ${OVERLINE} text-text-tertiary`}>Every day</h3>
            <DailyTools />
          </div>
          <div>
            <h2 className="font-display text-h2 font-bold text-text-primary">Personal</h2>
            <div className="mt-300 space-y-200">
              <p className="text-body text-text-secondary">
                When I hit a badly designed app, I don&apos;t just close it. I work out why it&apos;s behaving that
                way, screenshot it, send it to friends, and sometimes leave a comment for the developers. I can lose
                an entire day to state management, checking whether the right thing triggers and the right thing
                shows.
              </p>
              <p className="text-body text-text-secondary">
                What I&apos;d want a team to remember: that there was a designer here who could code a little, spoke
                the engineers&apos; language, and used it to make their jobs easier.
              </p>
            </div>
          </div>
        </div>
        <details className="group mt-500 rounded-card border border-border-default bg-background-surface">
          <summary className="focus-ring flex min-h-touch-target cursor-pointer list-none items-center justify-between gap-150 rounded-card px-250 py-150 text-body-sm font-semibold text-text-primary [&::-webkit-details-marker]:hidden">
            Show all {TOOL_COUNT} tools and {SKILLS.length} skills
            <ChevronDown aria-hidden="true" className="size-icon-sm text-text-tertiary transition-transform duration-fast group-open:rotate-180" />
          </summary>
          <div className="border-t border-border-default p-250">
            <ToolsGrid />
          </div>
        </details>
      </Section>

      {/* CTA (shared closing band) */}
      <ContactBand className="border-t border-border-default" />
    </>
  );
}
