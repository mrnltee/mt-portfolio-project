import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Hero } from "@/components/sections/hero";
import { TeamsStrip } from "@/components/sections/teams-strip";
import { WorkBand } from "@/components/sections/work-band";
import { WhatIBring } from "@/components/sections/what-i-bring";
import { ContactBand } from "@/components/sections/contact-band";
import { Container } from "@/components/layout/container";
import { caseStudies } from "@/lib/projects-data";

export default function Home() {
  const featured = caseStudies.filter((p) => p.featured && p.band);

  return (
    <>
      <Hero />
      <TeamsStrip />

      <section id="selected-work" aria-labelledby="selected-work-heading" className="scroll-mt-400 pt-1000 sm:pt-1400">
        <Container>
          <div className="mb-400 flex flex-col gap-200 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="mb-150 text-overline uppercase text-text-link">Selected work</p>
              <h2 id="selected-work-heading" className="text-balance font-display text-h2 font-bold text-text-primary">
                Three projects in detail
              </h2>
            </div>
            <Link href="/case-studies" className="focus-ring inline-flex shrink-0 items-center gap-75 rounded-field font-display text-body-sm font-semibold text-text-link underline-offset-50 hover:underline">
              See all {caseStudies.length} case studies <ArrowRight className="h-icon-sm w-icon-sm" aria-hidden="true" />
            </Link>
          </div>
          <div className="space-y-300">
            {featured.map((project) => (
              <div key={project.slug}>
                <WorkBand project={project} />
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section aria-labelledby="what-i-bring-heading" className="pt-1000 sm:pt-1400">
        <Container>
          <WhatIBring />
        </Container>
      </section>

      <ContactBand className="pb-800 pt-1000 sm:pb-1200 sm:pt-1400" />
    </>
  );
}
