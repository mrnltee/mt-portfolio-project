# Contact form that delivers to the owner's Gmail (design)

Date: 2026-12-18 · Size: small change (short design)

## Intent

Hiring managers and design leads can message the owner from the Contact page without opening their own
email app. Each message lands in the owner's Gmail inbox, and pressing Reply answers the visitor.

## Goals, non-goals, anti-goals

- **Goals:** a form on the Contact page (Name, Email, Message); delivery to the owner's Gmail through
  Resend; Reply goes to the visitor; spam kept out; follows the site's tokens-only rule and the owner's
  taste rules (status shown by a small coloured icon in a plain box; no side accent stripes).
- **Non-goals:** no copy or auto-reply to the visitor; no database or archive of messages; no form in the
  contact band at the end of other pages (it keeps its email link); no mailing list.
- **Anti-goals:** a message lost without the visitor knowing (every failure shows the owner's email
  address as a way through); spam reaching the inbox; another company storing messages beyond the email
  provider; a generic look (no card inside a card, no stripes).

## Constraints

- The site is a static export on Cloudflare Pages with no server. The part that sends email must be a
  Cloudflare Pages Function. Pages builds from the monorepo root (`apps/portfolio/README.md`, build
  settings), so the function lives in `functions/` at the repo root.
- Secrets (the Resend API key, the Turnstile secret) live only in the Pages project's settings, never in
  the repo or in chat.
- Messages are sent from the portfolio's own domain, `merneldesign.dev`, which must be verified in the
  owner's Resend account (today only another domain is).

## Approaches

1. **Pages Function + Resend** (chosen by the owner). Our own small endpoint sends through Resend from an
   address on `merneldesign.dev`. Free up to 3,000 emails a month; only Cloudflare and Resend handle
   messages. Costs one-time setup: DNS records, an API key, a Turnstile widget.
2. **Hosted form service** (Web3Forms, Formspree). Fastest to set up, no DNS. Rejected: a third company
   stores every message, emails carry its branding, free plans are capped.
3. **Cloudflare Email Workers (`send_email`).** Rejected: needs Email Routing on the domain and only sends
   to verified addresses through a Workers binding; more setup than Resend for no gain here.

## Design

**What the visitor sees** (Contact page). The heading and intro stay. Below them, on wide screens, the form
sits on the left and the existing contact cards (Email, LinkedIn, and Video call when a booking link is
set) stack on the right. On phones the form comes first. The form is not wrapped in a card: its fields
carry their own borders.

```
Contact
Open to full-time and contract product design roles…

Send a message                          [Email card]
Name     [                    ]
Email    [                    ]         [LinkedIn card]
Message  [                    ]
         [                    ]
[Send message]
Sent straight to my inbox. Your email is used only to reply.
```

**Behaviour.**
- All three fields are required. Each shows its problem when the visitor leaves it and again on Send
  (empty field; email that isn't an address; overly long input).
- Send shows a sending state and can't be pressed twice.
- Success replaces the form with a confirmation: green check icon, "Message sent", "Thanks, {name}. I
  usually reply within a couple of days."
- Failure keeps everything typed and shows an alert (red alert icon): the message didn't send; try again
  or email the owner directly, with the address as a link.
- Spam: Cloudflare Turnstile (an invisible check, no puzzles) plus a hidden field that only bots fill in.

**What the owner receives.** From `Portfolio contact form <contact@merneldesign.dev>` to the address in
`lib/site.ts` (`EMAIL`), Reply-To set to the visitor. Subject "Portfolio message from {name}". The body
holds the name, email and message as plain text, with a simple HTML version; visitor input is escaped.

**The endpoint.** `POST /api/contact` (`functions/api/contact.ts`) re-checks every field, verifies the
Turnstile token with Cloudflare, then calls Resend. It answers with success or a short error, and never
echoes secrets or stack traces.

**Turned on by the owner, like the booking link.** The form appears only once the public Turnstile site
key is set in `lib/site.ts` (`TURNSTILE_SITE_KEY`). Until then the Contact page looks as it does today, so
this can merge before setup is finished.

**One-time setup for the owner.**
1. Add `merneldesign.dev` in Resend (Claude can start this and send a link that adds the DNS records
   automatically when the domain's DNS is on Cloudflare).
2. In Resend, create an API key with sending access to that domain only.
3. In Cloudflare, create a Turnstile widget for `merneldesign.dev`.
4. In the Pages project's settings, add `RESEND_API_KEY` and `TURNSTILE_SECRET_KEY` (encrypted).
5. Put the Turnstile site key (public) in `lib/site.ts`.

**Docs.** `apps/portfolio/CLAUDE.md` (Contact conventions, where the function lives) and `HANDOVER.md`
(owner setup) are updated.

## Left to the builder

Exact length limits, the markup and component split, the function's file layout and types, how the
endpoint is tested locally (Turnstile publishes test keys; Resend's API is not reachable from the build
container, so its call is tested with a stand-in), and the copy's final wording within the lines above.
