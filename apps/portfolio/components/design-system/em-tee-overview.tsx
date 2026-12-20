import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/layout/container";
import { ButtonLink } from "@/components/ui/button";
import { ImagePlaceholder } from "@/components/ui/image-placeholder";
import { EM_TEE_LIVE, EM_TEE_URL } from "@/lib/site";

const IMG = "/images/case-studies/em-tee-design-system";

const FACTS = [
  { label: "Layers", value: "Base + brand" },
  { label: "Icons", value: "35, in three styles" },
  { label: "Themes", value: "Light and dark" },
  { label: "Contrast", value: "37 pairs checked per theme" },
  { label: "Outputs", value: "Rules, component page, website" },
];

const LAYERS = [
  {
    title: "Base",
    detail: "The same on every project: spacing, layout, components, icons, loading and error states, motion, accessibility and website sections. It has no colors, fonts or names.",
  },
  {
    title: "Brand",
    detail: "What makes a project look like itself: colors, fonts, logo, illustration and chart colors. em-tee is the first. A client gets their own.",
  },
];

const PREVIEWS = [
  { src: "logo", title: "Logo", detail: "The hyphen runs into the t, and the small mark joins all three.", alt: "The em-tee wordmark on plum, beside the small mark" },
  { src: "cards-light", dark: "cards-dark", title: "Components", detail: "Cards are for objects and tasks. Everything else sits in the open.", alt: "em-tee cards and a project list" },
  { src: "icons", title: "Icons", detail: "Combined by default, outline for dense tables, solid for selected items.", alt: "em-tee icons in combined, outline and solid styles" },
  { src: "illustration", title: "Illustration", detail: "The bar from the logo carries the work through each picture.", alt: "Four em-tee illustrations built from bars, pages and people" },
];

const sectionClass = "border-t border-border-default py-600 sm:py-800";
const h3 = "font-display text-h2 font-bold text-text-primary";

/** The em-tee tab on /design-system. The system itself lives at EM_TEE_URL, in its own colors and fonts. */
export function EmTeeOverview() {
  return (
    <Container className="py-600 sm:py-800">
      <div className="grid gap-500 pb-600 sm:pb-800 lg:grid-cols-inspector-end lg:items-start">
        <div className="max-w-measure-wide">
          <h2 className="max-w-measure font-display text-h1 font-bold text-text-primary">
            One base for every client, with the brand on top.
          </h2>
          <p className="mt-250 max-w-measure text-body-lg text-text-secondary">
            em-tee is my design practice, and this is the system behind it. The structure is shared by every project. The
            look belongs to one brand at a time.
          </p>
          <div className="mt-350 flex flex-wrap items-center gap-x-300 gap-y-150">
            {EM_TEE_LIVE && (
              <ButtonLink href={`${EM_TEE_URL}/design-system`} target="_blank" rel="noreferrer" size="md">
                Open the em-tee system
                <ArrowUpRight aria-hidden="true" className="size-icon-sm" />
                <span className="sr-only">(opens in a new tab)</span>
              </ButtonLink>
            )}
            <Link
              href="/case-studies/em-tee-design-system"
              className="focus-ring rounded-control font-medium text-text-link underline underline-offset-25"
            >
              Read the case study
            </Link>
          </div>
        </div>

        <dl aria-label="em-tee at a glance" className="divide-y divide-border-default border-y border-border-default">
          {FACTS.map((f) => (
            <div key={f.label} className="flex items-baseline justify-between gap-200 py-125">
              <dt className="text-body-sm text-text-secondary">{f.label}</dt>
              <dd className="text-right text-body-sm font-medium text-text-primary">{f.value}</dd>
            </div>
          ))}
        </dl>
      </div>

      <section aria-labelledby="em-tee-layers" className={sectionClass}>
        <h3 id="em-tee-layers" className={h3}>
          Same components, different brand
        </h3>
        <dl className="mt-300 grid gap-300 sm:grid-cols-2">
          {LAYERS.map((layer) => (
            <div key={layer.title}>
              <dt className="font-display text-h4 font-semibold text-text-primary">{layer.title}</dt>
              <dd className="mt-75 max-w-measure-narrow text-body text-text-secondary">{layer.detail}</dd>
            </div>
          ))}
        </dl>
        <figure className="mt-400">
          <ImagePlaceholder
            label="The same cards and list in the plain starter brand and in em-tee"
            src={`${IMG}/two-brands.png`}
            zoomable
            sizes="(max-width: 768px) 100vw, 1152px"
          />
          <figcaption className="mt-100 text-caption text-text-tertiary">
            Left: a plain starter brand. Right: em-tee. Only the brand file changed.
          </figcaption>
        </figure>
      </section>

      <section aria-labelledby="em-tee-parts" className={sectionClass}>
        <h3 id="em-tee-parts" className={h3}>
          What em-tee adds
        </h3>
        <ul className="mt-400 grid gap-x-300 gap-y-500 md:grid-cols-2">
          {PREVIEWS.map((p) => (
            <li key={p.title}>
              <ImagePlaceholder
                label={p.alt}
                src={`${IMG}/${p.src}.png`}
                srcDark={p.dark && `${IMG}/${p.dark}.png`}
                zoomable
                sizes="(max-width: 768px) 100vw, 560px"
              />
              <h4 className="mt-150 font-display text-h4 font-semibold text-text-primary">{p.title}</h4>
              <p className="mt-50 text-body-sm text-text-secondary">{p.detail}</p>
            </li>
          ))}
        </ul>
      </section>
    </Container>
  );
}
