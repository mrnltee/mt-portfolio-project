import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowRight, ChevronDown, Download, Mail } from "lucide-react";
import { Section } from "@/components/layout/section";
import { Avatar } from "@/components/ui/avatar";
import { ButtonLink } from "@/components/ui/button";
import { Card, CardBody } from "@/components/ui/card";
import { RevealOnScroll } from "@/components/motion/reveal-on-scroll";
import { CareerTimeline } from "@/components/sections/career-timeline";
import { DailyTools, TOOL_COUNT, ToolsGrid } from "@/components/sections/tools-grid";
import { ContactBand } from "@/components/sections/contact-band";
import { DAILY_TOOLS_CONFIRMED, SKILLS } from "@/lib/content";
import { CV_URL, EMAIL } from "@/lib/site";
import { cn } from "@/lib/utils";

const DESCRIPTION =
  "Product designer with ten-plus years across enterprise SaaS, AI document tooling, and cinema booking, designing for the stack engineers actually build in.";

export const metadata: Metadata = {
  title: "About — Mernel Tusoy",
  description: DESCRIPTION,
};

// Running body copy is capped to a comfortable reading measure (~70ch); cards, the facts panel and the timeline
// use the full section width.
const PROSE = "max-w-2xl";
const H2 = "font-display text-h2 font-bold text-text-primary";
const SECTION = "border-t border-border-default py-12 sm:py-16";

/** Visible placeholder for content only the owner can supply (see CLAUDE.md → Placeholders). */
function Replace({ children }: { children: ReactNode }) {
  return <span className="font-medium text-feedback-warning">[REPLACE] {children}</span>;
}

/** Quick facts for the opening. Each one restates something the page or the owner's CV already says. */
const FACTS = [
  { label: "Experience", value: "10+ years in tech" },
  { label: "Focus", value: "Enterprise, SaaS & AI products" },
  { label: "Based in", value: "Philippines · GMT+8" },
  { label: "Open to", value: "Remote work & relocation" },
  { label: "Freelance", value: "Since 2014" },
];

const SELECTED_WORK: {
  title: string;
  meta: string;
  highlight: string;
  body: string;
  caseStudy?: { href: string; label: string; confirmed: boolean };
  wide?: boolean;
}[] = [
  {
    title: "AI document processing",
    meta: "Actimai · 2021 – 2026",
    highlight: "Cron scheduling, rebuilt around a calendar people already understand",
    body: "Almost five years as the only designer on an enterprise platform spanning three portals: research, information architecture, workflow design, the design system, usability testing, and handoff. One example. The platform needed scheduled document runs, and the logic underneath was cron: engineer-shaped, not human-shaped. I studied how existing scheduling tools handled it, found that Apple Calendar had the clearest mental model, and rebuilt that logic into something an operations user could set up without thinking about cron at all.",
    caseStudy: { href: "/case-studies/extractly-document-ai", label: "Extractly — Document AI case study", confirmed: false },
    wide: true,
  },
  {
    title: "IBM",
    meta: "IBM · 2019 – 2021",
    highlight: "~30% less content development time",
    body: "Learning portals for IBM employees. Dense pedagogical requirements turned into navigable interfaces, built in React, Moodle, and WordPress with WCAG applied in the code. I built custom editor blocks so non-technical staff could update pages without a developer, cutting content development time by roughly 30%.",
  },
  {
    title: "Cinema booking",
    meta: "MobileGroup · 2017",
    highlight: "Three cinema chains, one coherent booking flow",
    body: "Search, showtimes, seat selection, and payment for SM Cinema, Robinsons Movieworld, and Shang Cineplex. Three chains, three sets of business rules, three seat layouts, one experience that had to stay coherent across all of them.",
  },
];

export default function AboutPage() {
  return (
    <>
      {/* Opening: who, in one line; the story; and the facts a hiring manager looks for first. */}
      <Section className="pb-12 pt-16 sm:pb-16 sm:pt-20">
        {/* Three blocks: header, facts, story. Small screens read them in that order, so the facts come right
            after the one-line summary; from lg the facts card sits beside both. */}
        <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_22rem] lg:gap-x-14 lg:gap-y-0">
          <div className="lg:col-start-1 lg:row-start-1">
            <div className="flex items-center gap-5">
              <Avatar
                src="/mernel-avatar-head.png"
                alt="Mernel Tusoy"
                size={88}
                className="bg-action-accent-subtle ring-1 ring-border-default"
              />
              <div>
                <p className="text-overline uppercase text-text-link">About</p>
                <h1 className="font-display text-h1 font-bold text-text-primary">Mernel Tusoy</h1>
              </div>
            </div>
            <p className={`mt-6 font-display text-h4 font-semibold text-text-primary ${PROSE}`}>{DESCRIPTION}</p>
          </div>

          <aside
            aria-labelledby="facts-heading"
            className="self-start rounded-card border border-border-default bg-background-surface p-5 shadow-surface lg:col-start-2 lg:row-span-2 lg:row-start-1"
          >
            <h2 id="facts-heading" className="text-overline uppercase text-text-tertiary">
              At a glance
            </h2>
            <dl className="mt-3 divide-y divide-border-default">
              {FACTS.map((f) => (
                <div key={f.label} className="flex items-baseline justify-between gap-4 py-2.5">
                  <dt className="text-body-sm text-text-secondary">{f.label}</dt>
                  <dd className="text-right text-body-sm font-medium text-text-primary">{f.value}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-5 grid gap-2">
              <ButtonLink href={CV_URL} download className="w-full">
                <Download aria-hidden="true" className="h-4 w-4" /> Download CV
              </ButtonLink>
              <ButtonLink href={`mailto:${EMAIL}`} variant="secondary" className="w-full">
                <Mail aria-hidden="true" className="h-4 w-4" /> Email me
              </ButtonLink>
            </div>
          </aside>

          <div className={`space-y-4 lg:col-start-1 lg:row-start-2 lg:mt-8 ${PROSE}`}>
              <p className="text-body-lg text-text-primary">
                I&apos;ve changed direction more than once. Web designer, graphic artist, UI/UX designer, and then
                in 2019 back into development.
              </p>
              <p className="text-body text-text-secondary">
                That last turn is the one that mattered. I&apos;d already been designing for a couple of years, so
                going back to building meant finding out exactly what a design file leaves unanswered. Every state
                and edge case I&apos;d been handing over and quietly hoping someone would resolve. Then I came back
                to design, and I haven&apos;t designed the same way since.
              </p>
              <p className="text-body text-text-secondary">
                Ten-plus years in software, and product design is where all of it finally sits in one place: the
                research, the systems, the interface, and the part where it actually gets built. Alongside the
                full-time roles, I&apos;ve kept a freelance practice running since 2014.
              </p>
          </div>

        </div>
      </Section>

      {/* Selected work: the evidence, with dates, a highlight and a case study where one exists. */}
      <Section className={SECTION} aria-labelledby="selected-work-heading">
        <h2 id="selected-work-heading" className={H2}>
          Selected work
        </h2>
        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
          {SELECTED_WORK.map((item, i) => (
            <RevealOnScroll key={item.title} delay={i * 0.06} className={cn(item.wide && "md:col-span-2")}>
              <Card className="h-full">
                <CardBody className={cn("flex h-full flex-col", item.wide && "lg:grid lg:grid-cols-[18rem_minmax(0,1fr)] lg:gap-10")}>
                  <div>
                    <p className="text-caption text-text-tertiary">{item.meta}</p>
                    <h3 className="mt-1 font-display text-h3 font-semibold text-text-primary">{item.title}</h3>
                    <p className="mt-3 border-l-2 border-action-primary pl-3 text-body-sm font-semibold text-text-primary">
                      {item.highlight}
                    </p>
                  </div>
                  <div className="mt-4 flex flex-1 flex-col lg:mt-0">
                    <p className={cn("text-body text-text-secondary", !item.wide && "lg:mt-4")}>{item.body}</p>
                    {item.caseStudy && (
                      <div className="mt-4 space-y-1.5">
                        {!item.caseStudy.confirmed && (
                          <p className="text-body-sm">
                            <Replace>Confirm this link: is the Extractly case study this work? If not, remove it.</Replace>
                          </p>
                        )}
                        <Link
                          href={item.caseStudy.href}
                          className="focus-ring inline-flex items-center gap-1.5 rounded-control text-body-sm font-semibold text-text-link hover:underline"
                        >
                          Read the {item.caseStudy.label} <ArrowRight aria-hidden="true" className="h-4 w-4" />
                        </Link>
                      </div>
                    )}
                  </div>
                </CardBody>
              </Card>
            </RevealOnScroll>
          ))}
        </div>
      </Section>

      {/* Working with engineers: the owner's account, beside room for an attributed recommendation. */}
      <Section className={SECTION} aria-labelledby="engineers-heading">
        <h2 id="engineers-heading" className={H2}>
          Working with engineers
        </h2>
        <div className="mt-8 grid gap-6 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
          <div className="rounded-card border-l-4 border-action-primary bg-background-surface p-6 shadow-surface sm:p-8">
            <p className="font-display text-h4 font-semibold text-text-primary">
              A QA engineer I worked with put it better than I would: I&apos;m reliable to work with because when
              something blocks on their end, I adjust.
            </p>
            <p className="mt-4 text-body text-text-secondary">
              That&apos;s most of it. I don&apos;t treat a constraint as a betrayal of the design. Sometimes the
              build comes back close to what I drew rather than identical, and if the behavior is right, close is
              fine. I&apos;ve been the person on the other end of that conversation. It changes what you fight for.
            </p>
          </div>
          <figure className="flex flex-col justify-center rounded-card border-2 border-dashed border-border-strong p-6 sm:p-8">
            <blockquote className="text-body text-text-secondary">
              <Replace>Add a real recommendation here: the quote, plus the person&apos;s name, role and company (a LinkedIn recommendation works well).</Replace>
            </blockquote>
            <figcaption className="mt-4 text-body-sm text-text-tertiary">Name · Role, Company</figcaption>
          </figure>
        </div>
      </Section>

      {/* Where I've worked */}
      <Section className={SECTION} aria-labelledby="worked-heading">
        <h2 id="worked-heading" className={H2}>
          Where I&apos;ve worked
        </h2>
        <p className={`mt-3 text-body text-text-secondary ${PROSE}`}>
          A quick tour of the teams I&apos;ve built things with, from early studios to enterprise, with room at the
          end for whatever comes next.
        </p>
        <CareerTimeline />
      </Section>

      {/* Tools: the everyday set first; the full grouped list and skills on request. */}
      <Section className={SECTION} aria-labelledby="tools-heading">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <h2 id="tools-heading" className={H2}>
            Tools I use
          </h2>
          <p className={`text-body-sm text-text-secondary ${PROSE}`}>
            Design, AI, and build tools I use across the product lifecycle.
          </p>
        </div>
        <h3 className="mb-3 mt-8 text-overline uppercase text-text-tertiary">Every day</h3>
        <DailyTools />
        {!DAILY_TOOLS_CONFIRMED && (
          <p className="mt-3 text-body-sm">
            <Replace>Confirm these daily tools (taken from your CV), then set DAILY_TOOLS_CONFIRMED in lib/content.ts.</Replace>
          </p>
        )}
        <details className="group mt-8 rounded-card border border-border-default bg-background-surface">
          <summary className="focus-ring flex min-h-11 cursor-pointer list-none items-center justify-between gap-3 rounded-card px-5 py-3 text-body-sm font-semibold text-text-primary [&::-webkit-details-marker]:hidden">
            Show all {TOOL_COUNT} tools and {SKILLS.length} skills
            <ChevronDown aria-hidden="true" className="h-4 w-4 text-text-tertiary transition-transform duration-fast group-open:rotate-180" />
          </summary>
          <div className="border-t border-border-default p-5">
            <ToolsGrid />
          </div>
        </details>
      </Section>

      {/* What I'm looking for · Personal */}
      <Section className={SECTION}>
        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <h2 className={H2}>What I&apos;m looking for</h2>
            <p className="mt-6 text-body text-text-secondary">
              Enterprise or SaaS products with real complexity in them: multiple roles, real rules, workflows that
              people live inside for eight hours. I work best on a team where engineers are in the room early
              rather than at the end.
            </p>
          </div>
          <div>
            <h2 className={H2}>Personal</h2>
            <div className="mt-6 space-y-4">
              <p className="text-body text-text-secondary">
                When I hit a badly designed app, I don&apos;t just close it. I work out why it&apos;s behaving that
                way, screenshot it, send it to friends, and sometimes leave a comment for the developers. I can
                lose an entire day to state management, checking whether the right thing triggers and the right
                thing shows.
              </p>
              <p className="text-body text-text-secondary">
                What I&apos;d want a team to remember: that there was a designer here who could code a little,
                spoke the engineers&apos; language, and used it to make their jobs easier.
              </p>
              <p className="text-body-sm">
                <Replace>Optional: one line from outside work (an interest, a hobby, where you are on weekends) so this section feels personal.</Replace>
              </p>
            </div>
          </div>
        </div>
      </Section>

      {/* CTA (shared closing band) */}
      <ContactBand className="border-t border-border-default" />
    </>
  );
}
