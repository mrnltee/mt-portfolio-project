import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Tag } from "@/components/ui/tag";
import { FrameLabel, frameName } from "@/components/ui/frame-label";
import { BrowserShot, MediaPanel, PhoneShot } from "@/components/sections/project-media";
import type { CaseStudy } from "@/types/project";

/**
 * A featured project on the home page: what it is, the owner's role, one evaluable fact,
 * and large, legible screenshots. The whole band is clickable, but the link is the title
 * (stretched with ::after), so its accessible name is the visible project title (WCAG 2.5.3).
 */
export function WorkBand({ project }: { project: CaseStudy }) {
  const band = project.band;
  if (!band) return null;
  const short = project.title.split(" —")[0].split(":")[0];
  const label = band.media === "phones" && band.images.length > 1 ? `${short.toLowerCase()} / before → after` : frameName(short, band.images[0].src);

  return (
    <article className="group relative grid overflow-hidden rounded-card border border-border-default bg-background-surface shadow-raised transition-shadow duration-normal hover:border-border-strong hover:shadow-overlay lg:min-h-panel-xl lg:grid-cols-media-start">
      <div className="order-2 flex flex-col justify-center gap-200 p-300 sm:p-500 lg:order-1 lg:p-600">
        <div className="flex flex-wrap gap-100">
          <Tag variant="accent">{project.category}</Tag>
          <Tag>{project.timeframe}</Tag>
        </div>
        <h3 className="text-balance font-display text-h3 font-semibold text-text-primary">
          <Link href={`/case-studies/${project.slug}`} className="focus-ring rounded-field after:absolute after:inset-0 after:content-['']">
            {project.title}
          </Link>
        </h3>
        <p className="text-body text-text-secondary">{project.summary}</p>
        <dl className="mt-50 space-y-150 border-t border-border-subtle pt-200">
          <div>
            <dt className="text-caption text-text-tertiary">My role</dt>
            <dd className="mt-25 text-body-sm text-text-primary">{project.role}</dd>
          </div>
          <div>
            <dt className="text-caption text-text-tertiary">{band.highlight.label}</dt>
            <dd className="mt-25 text-body-sm text-text-primary">{band.highlight.value}</dd>
          </div>
        </dl>
        <span aria-hidden="true" className="mt-50 inline-flex items-center gap-75 font-display text-body-sm font-semibold text-text-link group-hover:underline">
          Read the case study
          <ArrowRight className="h-icon-sm w-icon-sm transition-transform duration-normal group-hover:translate-x-25" />
        </span>
      </div>

      <MediaPanel tint={project.tint} label={<FrameLabel>{label}</FrameLabel>} className="order-1 min-h-panel-md gap-200 px-300 pb-400 pt-700 sm:gap-400 lg:order-2 lg:p-500 lg:pt-700">
        {band.media === "phones" &&
          band.images.map((img, i) => (
            <figure key={img.src} className="flex flex-col items-center gap-150">
              <PhoneShot shot={img} className={i === band.images.length - 1 ? "w-phone-xs sm:w-phone-lg" : "w-phone-2xs sm:w-phone-sm"} sizes="180px" />
              {img.tag && <Tag>{img.tag}</Tag>}
            </figure>
          ))}
        {band.media === "browser" && <BrowserShot shot={band.images[0]} className="w-full max-w-measure-narrow" />}
        {band.media === "image" && (
          <BrowserShot shot={band.images[0]} aspect="aspect-[16/9]" className="w-full max-w-measure-narrow" />
        )}
      </MediaPanel>
    </article>
  );
}
