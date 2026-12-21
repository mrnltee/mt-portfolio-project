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
  { src: "logo", dark: "logo-dark", title: "Logo", detail: "The hyphen runs into the t, and the small mark joins all three.", alt: "The em-tee wordmark on plum, beside the small mark" },
  { src: "cards-light", dark: "cards-dark", title: "Components", detail: "Cards are for objects and tasks, and everything else sits in the open.", alt: "em-tee cards and a project list" },
  { src: "icons", dark: "icons-dark", title: "Icons", detail: "Combined by default, outline for dense tables, solid for selected items.", alt: "em-tee icons in combined, outline and solid styles" },
  { src: "illustration", dark: "illustration-dark", title: "Illustration", detail: "The bar from the logo carries the work through each picture.", alt: "Four em-tee illustrations built from bars, pages and people" },
];

const MOCKUPS = [
  { src: "banner", title: "Roll-up banners", detail: "A plum and a white version, each with the logo at the top.", alt: "Two roll-up banners, one plum and one white, each with the em-tee wordmark at the top and an illustration below" },
  { src: "signage", title: "Shop front", detail: "The wordmark on a plum fascia, an illustration on the window.", alt: "A shop front with the white em-tee wordmark on a plum fascia above two windows and a door" },
  { src: "letterhead", title: "Letterhead and envelope", detail: "The wordmark top left, the web address in the footer.", alt: "A letterhead and an envelope, each with the plum em-tee wordmark in the top left corner" },
  { src: "business-cards", title: "Business cards", detail: "The wordmark alone on the front, the details on the back.", alt: "Two business cards: a plum front with the white wordmark, and a white back with a name and web address" },
  { src: "mugs", title: "Mugs", detail: "The plum wordmark on white, the white mark on plum.", alt: "A white mug with the plum em-tee wordmark beside a plum mug with the white em-tee mark" },
  { src: "van", title: "Van", detail: "A large wordmark on the side, the web address on a plum band.", alt: "A white van with a large plum em-tee wordmark on its side and the web address on a plum band" },
  { src: "polo", title: "Polo shirt", detail: "The small mark on the chest, with white tipping on the collar and sleeves.", alt: "A plum polo shirt with the white em-tee mark on the chest and white stripes on the collar and sleeves" },
  { src: "caps", title: "Caps", detail: "The wordmark on plum, the mark on off-white.", alt: "A plum cap with the white em-tee wordmark beside an off-white cap with the plum mark" },
  { src: "jacket", title: "Jacket", detail: "The wordmark in white across the back.", alt: "The back of a dark jacket with the white em-tee wordmark across the shoulders" },
  { src: "phone-cases", title: "Phone cases", detail: "The mark large on plum, the wordmark small on off-white.", alt: "Two phone cases: plum with a large white em-tee mark, and off-white with a small plum wordmark" },
  { src: "luggage", title: "Luggage tag", detail: "The wordmark on the tag, the case left plain.", alt: "A plum suitcase with a white luggage tag that carries the em-tee wordmark" },
  { src: "laptop", title: "Laptop stickers", detail: "The app icon, the wordmark and two illustrations, spaced apart.", alt: "A laptop lid with four em-tee stickers: the app icon, two illustrations and the wordmark" },
  { src: "tablet", title: "Tablet", detail: "The em-tee services page on a tablet.", alt: "A tablet showing the em-tee services page with its plum hero and pear button" },
];

const PHOTOS = [
  { src: "woven-label", title: "Neck label", detail: "The wordmark woven in white on a plum label.", alt: "A plum woven label with the white em-tee wordmark, sewn inside the neck of an off-white T-shirt" },
  { src: "bomber", title: "Jacket", detail: "The small mark in white below the collar.", alt: "The back of a dark plum bomber jacket with the white em-tee mark below the collar" },
  { src: "business-cards", title: "Business cards", detail: "The wordmark on the plum front, the bar on the back.", alt: "Two business cards on stone: a plum front with the em-tee wordmark, and a cream back with a placeholder name and the plum bar" },
  { src: "stationery", title: "Letterhead, envelope and folder", detail: "The wordmark on the paper, the bar on the plum folder.", alt: "A letterhead, an envelope and a plum folder on a wooden desk, the paper with the em-tee wordmark and the folder with a white bar" },
  { src: "mug", title: "Mug", detail: "The bar in white, running across a plum mug and turning down.", alt: "A matte plum mug on a wooden table with the white em-tee bar running across it and turning down" },
  { src: "umbrella", title: "Umbrella", detail: "The wordmark on a plum umbrella, on a wet street at dusk.", alt: "A person on a wet street at dusk holding a plum umbrella with the white em-tee wordmark" },
  { src: "small-merch", title: "Badge, key fob and tags", detail: "The mark on the badge and fob, the wordmark and the bar on the tags.", alt: "A round badge with the em-tee mark, a plum leather key fob, and two cream swing tags, one with the wordmark and one with the bar" },
  { src: "laptop", title: "Laptop skin", detail: "The mark large and centered on a plum skin.", alt: "A laptop with a plum skin and a large white em-tee mark in the middle of the lid" },
  { src: "welcome-kit", title: "Welcome kit", detail: "A box, a tee, a notebook, an ID card, stickers and a bottle.", alt: "A welcome kit laid out on linen: a plum box, a white tee, a notebook, an ID card on a lanyard, stickers and a bottle, each with an em-tee logo" },
  { src: "shopping-bags", title: "Shopping bags", detail: "The wordmark on white, the mark pressed into plum.", alt: "A white paper bag with the plum em-tee wordmark beside a plum bag with the mark pressed into it" },
  { src: "delivery-van", title: "Delivery van", detail: "A plum panel with the wordmark at the back, the rest left white.", alt: "A white delivery van with a plum panel at the rear carrying the white em-tee wordmark" },
  { src: "reception", title: "Reception", detail: "The wordmark in raised plum letters above the desk.", alt: "A pale reception wall with the em-tee wordmark in raised plum letters above a light wood desk" },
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
              <ButtonLink href={EM_TEE_URL} target="_blank" rel="noreferrer" size="md">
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
            srcDark={`${IMG}/two-brands-dark.png`}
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

      <section aria-labelledby="em-tee-in-use" className={sectionClass}>
        <h3 id="em-tee-in-use" className={h3}>
          The brand in use
        </h3>
        <p className="mt-150 max-w-measure text-body text-text-secondary">
          Mockups of em-tee on print, signs, clothing and devices, drawn to the logo rules in the brand file.
        </p>
        <ul className="mt-400 grid gap-x-300 gap-y-500 sm:grid-cols-2 lg:grid-cols-3">
          {MOCKUPS.map((m) => (
            <li key={m.src}>
              <ImagePlaceholder
                label={m.alt}
                src={`${IMG}/brand/${m.src}.png`}
                zoomable
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 368px"
              />
              <h4 className="mt-150 font-display text-h4 font-semibold text-text-primary">{m.title}</h4>
              <p className="mt-50 text-body-sm text-text-secondary">{m.detail}</p>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="em-tee-photos" className={sectionClass}>
        <h3 id="em-tee-photos" className={h3}>
          The brand in photos
        </h3>
        <p className="mt-150 max-w-measure text-body text-text-secondary">
          Concept photos. I generated each scene, then placed the real logo files on it, so the products are made up but
          the logo is exact.
        </p>
        <ul className="mt-400 grid gap-x-300 gap-y-500 sm:grid-cols-2 lg:grid-cols-3">
          {PHOTOS.map((p) => (
            <li key={p.src}>
              <ImagePlaceholder
                label={p.alt}
                src={`${IMG}/brand/photos/${p.src}.jpg`}
                zoomable
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 368px"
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
