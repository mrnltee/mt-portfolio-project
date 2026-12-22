import type { overlays } from "@mt/tokens";

/** The portfolio's public address. Used for canonical URLs, the sitemap and structured data. */
export const SITE_URL = "https://merneldesign.dev";

export const SITE_NAME = "Mernel Tusoy";

export const LINKEDIN_URL = "https://www.linkedin.com/in/merneltusoy";

/** The em-tee design system, with the practice's services page at /services. The pages live in apps/em-tee and deploy as their own Pages project. */
export const EM_TEE_URL = "https://em-tee-solutions.merneldesign.dev";
/** Set to false to hide every link to EM_TEE_URL, for example if it goes offline. */
export const EM_TEE_LIVE: boolean = true;

export const EMAIL = "mbtusoy@gmail.com";

export const CV_URL = "/MTusoy_Product_Designer_CV.pdf";

/**
 * SITE SETTING — Google Calendar booking page (Calendar → Create → Appointment schedule →
 * Share → copy the link). Paste it here and "Book a call" appears on the Contact page and in the
 * closing contact band. Leave it empty to hide the button everywhere.
 */
export const BOOKING_URL: string = "https://calendar.app.google/BAXvXJriyZkeT4329";

/**
 * SITE SETTING — the contact form's Cloudflare Turnstile site key (public; Cloudflare → Turnstile →
 * your widget). Paste it here and the "Send a message" form appears on the Contact page. It pairs with two
 * secrets set in the Pages project's settings, never here: TURNSTILE_SECRET_KEY and RESEND_API_KEY
 * (see HANDOVER.md). Leave it empty to hide the form.
 */
export const TURNSTILE_SITE_KEY: string = "0x4AAAAAAG1lAkM2QAVTS2IV";

/** IANA zone for the "local time" card. */
export const TIME_ZONE = "Asia/Manila";

/** Every accent @mt/tokens ships. Each one passes WCAG AA in light and dark (enforced by `npm run validate`). */
export type Accent = (typeof overlays)["accent"]["values"][number];

/**
 * SITE SETTING — the portfolio's accent colour.
 *
 * Change this one value to repaint buttons, links, focus rings, tags and the brand mark:
 * "burnt-orange" | "terracotta" | "pine" | "oxblood" | "ochre" | "ink".
 * It is set as `<html data-accent>`; the type above rejects anything @mt/tokens doesn't ship.
 */
export const SITE_ACCENT: Accent = "burnt-orange";
