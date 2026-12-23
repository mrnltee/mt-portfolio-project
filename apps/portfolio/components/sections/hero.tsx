"use client";

import { getImageProps } from "next/image";
import { ButtonLink } from "@/components/ui/button";
import { FrameLabel } from "@/components/ui/frame-label";
import { BrandMark } from "@/components/sections/brand-mark";
import { LocalTime } from "@/components/sections/local-time";
import { Container } from "@/components/layout/container";
import { CV_URL } from "@/lib/site";

const card = "relative overflow-hidden rounded-card border border-border-default bg-background-surface";

/**
 * The hero portrait waves on a loop (an animated GIF, 360px, 8fps). A GIF ignores the reader's motion
 * setting, so it sits in a <picture> that serves it only to prefers-reduced-motion: no-preference; everyone
 * else, and any browser without <picture>, gets the still PNG.
 */
function AnimatedPortrait() {
  const common = {
    alt: "Illustrated portrait of Mernel Tusoy",
    fill: true,
    priority: true,
    sizes: "(max-width: 1024px) 50vw, 216px",
  };
  const { props: animated } = getImageProps({ ...common, src: "/mernel-avatar.gif" });
  const { props: still } = getImageProps({ ...common, src: "/mernel-avatar.png" });
  return (
    <picture>
      <source media="(prefers-reduced-motion: no-preference)" srcSet={animated.srcSet ?? animated.src} />
      <img {...still} alt={common.alt} className="object-cover object-top" />
    </picture>
  );
}

/**
 * Bento hero: the statement and actions in the large card; a portrait, the owner's local
 * time and the interactive brand mark beside it. Content order in the DOM is statement first,
 * so the reading order matches the visual priority at every width.
 */
export function Hero() {
  return (
    <section aria-labelledby="hero-heading" className="pb-200 pt-200 sm:pt-600">
      <Container className="grid grid-cols-1 gap-150 sm:gap-250 lg:grid-cols-panel-end">
        <div className={`${card} flex flex-col items-start justify-center gap-250 p-300 sm:p-500 lg:min-h-panel-2xl lg:p-600`}>
          <p className="inline-flex items-center gap-100 rounded-pill border border-border-default px-150 py-75 text-caption text-text-primary">
            <span aria-hidden="true" className="h-100 w-100 rounded-pill bg-feedback-success" />
            Open to full-time &amp; contract roles
          </p>
          <p className="text-overline uppercase text-text-link">Product Designer · 10+ years in software</p>
          <h1 id="hero-heading" className="text-balance font-display text-h1 font-bold tracking-tight text-text-primary sm:text-display">
            I design complex software that holds up in code.
          </h1>
          <p className="max-w-measure text-body text-text-secondary sm:text-body-lg">
            Enterprise and SaaS products, from research to design systems. With a background in front-end development, I
            work with engineers early so edge cases get solved before handoff.
          </p>
          <div className="mt-100 flex w-full flex-col gap-150 sm:w-auto sm:flex-row">
            <ButtonLink href="#selected-work">See selected work</ButtonLink>
            <ButtonLink href={CV_URL} variant="secondary" download>
              Download CV
            </ButtonLink>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-150 sm:gap-250 lg:grid-rows-hero-start">
          <div className={`${card} min-h-panel-sm bg-background-surface-subtle`}>
            <AnimatedPortrait />
            <FrameLabel className="absolute left-150 top-150">mernel.gif</FrameLabel>
          </div>
          <div className={`${card} flex flex-col justify-between gap-200 p-200 sm:p-300`}>
            <div>
              <p className="text-overline uppercase text-text-tertiary">Local time</p>
              <LocalTime className="mt-50 block font-display text-h3 font-bold text-text-primary sm:text-h2" />
              <p className="mt-50 text-caption text-text-secondary">Philippines · GMT+8</p>
            </div>
            <p className="border-t border-border-subtle pt-150 text-body-sm text-text-primary">Remote work &amp; relocation</p>
          </div>
          <div className={`${card} col-span-2 flex items-center justify-between gap-200 p-200 sm:p-300`}>
            <div>
              <p className="font-display text-h4 font-semibold text-text-primary">Why the box is empty</p>
              <p className="mt-50 text-body-sm text-text-secondary">Read the story behind the mark.</p>
            </div>
            <BrandMark compact />
          </div>
        </div>
      </Container>
    </section>
  );
}
