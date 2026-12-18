import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Container } from "@/components/layout/container";
import { Breadcrumb } from "@/components/ui/breadcrumb";
import { Tag } from "@/components/ui/tag";
import { FrameLabel, frameName } from "@/components/ui/frame-label";
import { ImagePlaceholder } from "@/components/ui/image-placeholder";
import { BrowserShot, MediaPanel, PhoneShot, type Device } from "@/components/sections/project-media";
import { ComparePhone } from "@/components/sections/compare-phone";
import { ContactBand } from "@/components/sections/contact-band";
import { PrototypeEmbed } from "@/components/sections/prototype-embed";
import { ImageModeScope } from "@/components/ui/image-mode-toggle";
import { cn } from "@/lib/utils";
import type { CaseStudy, ProcessBlock } from "@/types/project";

/** Minimal shape needed to link to a neighbouring case study. */
type CaseStudyLink = Pick<CaseStudy, "slug" | "title">;

const PROSE = "max-w-measure-prose";
const h2 = "text-balance font-display text-h2 font-bold text-text-primary";
/** A text section on wide screens: the heading in a narrow left column, the copy beside it (stacked below lg). */
const SPLIT = "grid grid-cols-1 gap-250 lg:grid-cols-heading-start lg:gap-x-800";

/** Spacing rule: a caption sits 8px under its own figure; the next item is ≥24px away. */
function Figure({ project, src, srcDark, label, aspect, caption, device, compare }: { project: CaseStudy; src?: string; srcDark?: string; label: string; aspect?: CaseStudy["coverAspect"]; caption?: string; device?: Device; compare?: ProcessBlock["compareWith"] }) {
  const short = project.title.split(" —")[0].split(":")[0];
  const portrait = aspect === "portrait";
  const comparing = Boolean(portrait && src && compare);
  return (
    <figure>
      <ImageModeScope enabled={Boolean(src && (srcDark || (comparing && compare?.imageDark)))}>
        <MediaPanel
          tint={project.tint}
          label={src ? <FrameLabel>{comparing ? `${short.toLowerCase()} / before → after` : frameName(short, src)}</FrameLabel> : undefined}
          className={cn("rounded-card", portrait ? "px-300 pb-300 pt-700 sm:pb-500" : "p-200 pt-700 sm:p-400 sm:pt-700")}
        >
          {comparing && src && compare ? (
            <div className="flex w-phone-xl flex-col gap-200 sm:w-phone-2xl">
              <ComparePhone
                before={{ src, srcDark, label }}
                after={{ src: compare.image, srcDark: compare.imageDark, label: compare.imageLabel }}
                device={device}
                className="w-full"
              />
              <div aria-hidden="true" className="flex justify-between">
                <Tag>Before</Tag>
                <Tag>After</Tag>
              </div>
            </div>
          ) : portrait && src ? (
            <PhoneShot shot={{ src, srcDark, label, device }} zoomable className="w-phone-xl sm:w-phone-2xl" sizes="240px" />
          ) : (
            <ImagePlaceholder label={label} src={src} srcDark={srcDark} aspect={aspect ?? "video"} zoomable sizes="(max-width: 768px) 100vw, 1152px" className="w-full shadow-overlay" />
          )}
        </MediaPanel>
      </ImageModeScope>
      <figcaption className="mt-100 text-caption text-text-tertiary">
        {comparing ? "Drag the handle to compare before and after." : (caption ?? label)}
      </figcaption>
    </figure>
  );
}

export function CaseStudyTemplate({ project, next }: { project: CaseStudy; prev?: CaseStudyLink | null; next?: CaseStudyLink | null }) {
  const facts: [string, string][] = [
    ["Role", project.role],
    ["Timeframe", project.timeframe],
    ...(project.platforms?.length ? ([["Platform", project.platforms.join(", ")]] as [string, string][]) : []),
    ["Tools", project.tools.join(", ")],
  ];
  const coverPortrait = project.coverAspect === "portrait";
  const gallery = project.solution.gallery ?? [];
  const portraitGallery = gallery.every((g) => g.aspect === "portrait");
  const metrics = project.outcome.metrics ?? [];

  return (
    <article>
      {/* Header: what this is, before anything else */}
      <header className="pb-600 pt-400 sm:pb-800 sm:pt-500">
        <Container>
          <Breadcrumb items={[{ label: "Work", href: "/case-studies" }, { label: project.title }]} />
          {/* Phones: intro → cover → facts, so the work shows on the first screen. lg: two columns, cover spans both rows. */}
          <div className="mt-300 grid grid-cols-1 gap-300 lg:grid-cols-media-end lg:grid-rows-[auto_1fr] lg:gap-x-600 lg:gap-y-250">
            <div className="flex flex-col gap-250 lg:self-end">
              <div className="flex flex-wrap gap-100">
                <Tag variant="accent">{project.category}</Tag>
                <Tag>{project.timeframe}</Tag>
              </div>
              <h1 className="text-balance font-display text-h1 font-bold text-text-primary">{project.title}</h1>
              <p className="max-w-measure-lead text-body-lg text-text-secondary">{project.summary}</p>
            </div>
            <div className="lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:self-center">
              {project.cover && (
                <ImageModeScope enabled={Boolean(project.coverDark)}>
                  <MediaPanel
                    tint={project.tint}
                    label={<FrameLabel>{frameName(project.title.split(" —")[0].split(":")[0], project.cover)}</FrameLabel>}
                    className={cn("rounded-card", coverPortrait ? "min-h-panel-lg px-300 pb-400 pt-700 lg:min-h-panel-3xl" : "p-200 pt-700 sm:p-400 sm:pt-700")}
                  >
                    {coverPortrait ? (
                      <PhoneShot shot={{ src: project.cover, srcDark: project.coverDark, label: project.coverLabel }} className="w-phone-md sm:w-phone-2xl" sizes="240px" />
                    ) : (
                      <BrowserShot shot={{ src: project.cover, srcDark: project.coverDark, label: project.coverLabel }} aspect="aspect-video" className="w-full" />
                    )}
                  </MediaPanel>
                </ImageModeScope>
              )}
            </div>
            <div className="flex flex-col gap-250 lg:self-start">
              <dl className="grid grid-cols-1 overflow-hidden rounded-card border border-border-default bg-background-surface sm:grid-cols-2">
                {facts.map(([k, v], i) => (
                  <div key={k} className={cn("border-border-subtle px-250 py-200", i > 0 && "border-t", i === 1 && "sm:border-l sm:border-t-0", i > 1 && i % 2 === 1 && "sm:border-l")}>
                    <dt className="text-caption text-text-tertiary">{k}</dt>
                    <dd className="mt-50 text-body-sm text-text-primary">{v}</dd>
                  </div>
                ))}
              </dl>
              {(project.websiteUrl || project.prototypeUrl || project.figmaFileUrl) && (
                <div className="flex flex-wrap gap-x-300 gap-y-100">
                  {project.websiteUrl && (
                    <a href={project.websiteUrl} target="_blank" rel="noopener noreferrer" className="focus-ring inline-flex items-center gap-75 rounded-field font-display text-body-sm font-semibold text-text-link underline-offset-50 hover:underline">
                      Visit the live website <ArrowUpRight className="h-icon-sm w-icon-sm" aria-hidden="true" />
                      <span className="sr-only">(opens in a new tab)</span>
                    </a>
                  )}
                  {project.prototypeUrl && (
                    <a href={project.prototypeUrl} target="_blank" rel="noopener noreferrer" className="focus-ring inline-flex items-center gap-75 rounded-field font-display text-body-sm font-semibold text-text-link underline-offset-50 hover:underline">
                      View the Figma prototype <ArrowUpRight className="h-icon-sm w-icon-sm" aria-hidden="true" />
                      <span className="sr-only">(opens in a new tab)</span>
                    </a>
                  )}
                  {project.figmaFileUrl && (
                    <a href={project.figmaFileUrl} target="_blank" rel="noopener noreferrer" className="focus-ring inline-flex items-center gap-75 rounded-field font-display text-body-sm font-semibold text-text-link underline-offset-50 hover:underline">
                      View the Figma file <ArrowUpRight className="h-icon-sm w-icon-sm" aria-hidden="true" />
                      <span className="sr-only">(opens in a new tab)</span>
                    </a>
                  )}
                </div>
              )}
            </div>
          </div>
        </Container>
      </header>

      {/* What I did */}
      {project.contribution?.length ? (
        <section aria-labelledby="contribution-heading">
          <Container>
            <div className="grid gap-300 rounded-card border border-border-default bg-background-surface p-300 sm:p-500 lg:grid-cols-sidebar-start lg:gap-600">
              <h2 id="contribution-heading" className="font-display text-h4 font-semibold text-text-primary">
                What I did
              </h2>
              <ul className="space-y-150">
                {project.contribution.map((c) => (
                  <li key={c} className="flex gap-150 text-body text-text-primary">
                    <span aria-hidden="true" className="mt-125 h-75 w-75 shrink-0 rounded-pill bg-action-primary" />
                    {c}
                  </li>
                ))}
              </ul>
            </div>
          </Container>
        </section>
      ) : null}

      {/* Problem */}
      <section aria-labelledby="problem-heading" className="pt-800 sm:pt-1200">
        <Container className={SPLIT}>
          <h2 id="problem-heading" className={h2}>
            The problem
          </h2>
          <div className={cn(PROSE, "space-y-200 text-body-lg text-text-secondary")}>
            {project.problem.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
        </Container>
      </section>

      {/* Process */}
      <section aria-labelledby="process-heading" className="pt-800 sm:pt-1200">
        <Container>
          <h2 id="process-heading" className={h2}>
            Process
          </h2>
          <ol className="mt-500 space-y-800 sm:space-y-1000">
            {project.process.map((block, i) => {
              const title = (
                <>
                  <p aria-hidden="true" className="font-mono text-caption text-text-link">
                    {String(i + 1).padStart(2, "0")}
                  </p>
                  <h3 className="mt-100 text-balance font-display text-h3 font-semibold text-text-primary">{block.heading}</h3>
                </>
              );
              const figure = (
                <Figure project={project} src={block.image} srcDark={block.imageDark} label={block.imageLabel} aspect={block.aspect} device={block.device} compare={block.compareWith} />
              );
              return (
                <li key={block.heading}>
                  {block.aspect === "portrait" ? (
                    // A phone screen: the text beside it.
                    <div className="grid grid-cols-1 items-center gap-400 lg:grid-cols-media-end lg:gap-800">
                      <div className={PROSE}>
                        {title}
                        <p className="mt-150 text-body text-text-secondary">{block.body}</p>
                      </div>
                      {figure}
                    </div>
                  ) : (
                    // A wide screenshot: the step title and its text side by side above it, so the text uses the width.
                    <div className="grid grid-cols-1 gap-400">
                      <div className={SPLIT}>
                        <div>{title}</div>
                        <p className={cn(PROSE, "text-body text-text-secondary lg:pt-350")}>{block.body}</p>
                      </div>
                      {figure}
                    </div>
                  )}
                </li>
              );
            })}
          </ol>
        </Container>
      </section>

      {/* Solution */}
      <section aria-labelledby="solution-heading" className="pt-800 sm:pt-1200">
        <Container>
          <div className={SPLIT}>
            <h2 id="solution-heading" className={h2}>
              The design
            </h2>
            <p className={cn(PROSE, "text-body-lg text-text-secondary")}>{project.solution.body}</p>
          </div>
          {gallery.length > 0 && (
            <ul className={cn("mt-500 grid grid-cols-1 gap-x-300 gap-y-500", portraitGallery ? "sm:grid-cols-2 lg:grid-cols-4" : "md:grid-cols-2")}>
              {gallery.map((item) => (
                <li key={item.label}>
                  <figure>
                    <ImageModeScope enabled={Boolean(item.image && item.imageDark)} toggleClassName="right-150 top-150">
                      {item.aspect === "portrait" && item.image ? (
                        <MediaPanel tint="neutral" className="rounded-card px-300 py-400">
                          <PhoneShot shot={{ src: item.image, srcDark: item.imageDark, label: item.label, device: item.device }} zoomable className="w-phone-sm sm:w-phone-md" sizes="180px" />
                        </MediaPanel>
                      ) : (
                        <ImagePlaceholder label={item.label} src={item.image} srcDark={item.imageDark} aspect={item.aspect ?? "video"} zoomable sizes="(max-width: 768px) 100vw, 560px" />
                      )}
                    </ImageModeScope>
                    <figcaption className="mt-100">
                      <span className="block text-label text-text-primary">{item.label}</span>
                      <span className="mt-25 block text-caption text-text-tertiary">{item.caption}</span>
                    </figcaption>
                  </figure>
                </li>
              ))}
            </ul>
          )}
        </Container>
      </section>

      {/* Interactive prototype */}
      {project.prototypeEmbedUrl && (
        <section aria-labelledby="prototype-heading" className="pt-800 sm:pt-1200">
          <Container>
            <h2 id="prototype-heading" className={h2}>
              Try the prototype
            </h2>
            <div className="mt-500">
              <PrototypeEmbed
                platforms={[
                  { platform: "ios", embedUrl: project.prototypeEmbedUrl, url: project.prototypeUrl, poster: project.cover, posterDark: project.coverDark },
                  ...(project.prototypeAndroid ? [{ platform: "android" as const, ...project.prototypeAndroid }] : []),
                ]}
                flows={project.prototypeFlows}
                title={`${project.title}: interactive Figma prototype`}
                tint={project.tint}
              />
            </div>
          </Container>
        </section>
      )}

      {/* Outcome */}
      <section aria-labelledby="outcome-heading" className="pt-800 sm:pt-1200">
        <Container className={SPLIT}>
          <h2 id="outcome-heading" className={h2}>
            Result
          </h2>
          <div>
            <p className={cn(PROSE, "text-body-lg text-text-secondary")}>{project.outcome.summary}</p>
            {metrics.length > 0 && (
            <dl className={cn("mt-400 grid grid-cols-1 gap-200 sm:gap-300", metrics.length === 2 ? "sm:grid-cols-2" : "sm:grid-cols-3")}>
              {metrics.map((m) => (
                // Label first in the markup (dt before dd); the value is shown first visually.
                <div key={m.label} className="flex flex-col-reverse justify-end gap-50 rounded-card border border-border-default bg-background-surface p-300">
                  <dt className="text-caption text-text-secondary">{m.label}</dt>
                  <dd className="font-display text-h2 font-bold text-text-link">{m.value}</dd>
                </div>
              ))}
            </dl>
            )}
          </div>
        </Container>
      </section>

      {/* Where to next: contact first (the reader just finished evaluating), then more work */}
      <ContactBand className="pb-300 pt-800 sm:pb-300 sm:pt-1200" />
      <nav aria-label="More work" className="pb-800">
        <Container className="grid grid-cols-1 gap-200 sm:grid-cols-[minmax(0,1fr)_auto]">
          {next && (
            <Link
              href={`/case-studies/${next.slug}`}
              className="focus-ring group flex items-center justify-between gap-300 rounded-card border border-border-default bg-background-surface p-300 shadow-raised hover:border-border-strong hover:shadow-overlay"
            >
              <span>
                <span className="block text-overline uppercase text-text-tertiary">Next case study</span>
                <span className="mt-50 block font-display text-h3 font-semibold text-text-primary">{next.title}</span>
              </span>
              <ArrowRight className="h-icon-lg w-icon-lg shrink-0 text-text-link transition-transform duration-normal group-hover:translate-x-50" aria-hidden="true" />
            </Link>
          )}
          <Link
            href="/case-studies"
            className="focus-ring inline-flex items-center justify-center gap-100 rounded-card border border-border-default px-300 py-250 font-display text-body-sm font-semibold text-text-link hover:border-border-strong"
          >
            All work <ArrowRight className="h-icon-sm w-icon-sm" aria-hidden="true" />
          </Link>
        </Container>
      </nav>
    </article>
  );
}
