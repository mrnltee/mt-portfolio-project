import type { Metadata } from "next";
import type { ComponentType } from "react";
import { CalendarDays, Mail } from "lucide-react";
import { LinkedInIcon } from "@/components/ui/icons";
import { Section } from "@/components/layout/section";
import { Card, CardBody } from "@/components/ui/card";
import { ButtonLink } from "@/components/ui/button";
import { ContactForm } from "@/components/sections/contact-form";
import { BOOKING_URL, EMAIL, LINKEDIN_URL, TURNSTILE_SITE_KEY } from "@/lib/site";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Contact — Mernel Tusoy",
  description: "Get in touch about roles, collaborations, or feedback.",
};

const CONTACT_LINKS: {
  label: string;
  value: string;
  href: string;
  description: string;
  icon: ComponentType<{ className?: string }>;
  cta: string;
}[] = [
  {
    label: "Email",
    value: EMAIL,
    href: `mailto:${EMAIL}`,
    description: "Best for role inquiries and project details.",
    icon: Mail,
    cta: "Send an email",
  },
  // Shown only once BOOKING_URL is set in lib/site.ts.
  ...(BOOKING_URL
    ? [
        {
          label: "Video call",
          value: "30 minutes on Google Meet",
          href: BOOKING_URL,
          description: "Pick an open time. The Meet link arrives with the booking.",
          icon: CalendarDays,
          cta: "Book a call",
        },
      ]
    : []),
  {
    label: "LinkedIn",
    value: "linkedin.com/in/merneltusoy",
    href: LINKEDIN_URL,
    description: "Connect or see full work history.",
    icon: LinkedInIcon,
    cta: "View profile",
  },
];

function ContactCards() {
  return (
    <>
      {CONTACT_LINKS.map((link) => (
        <Card key={link.label} className="h-full">
          <CardBody className="flex h-full flex-col">
            <div className="flex items-center gap-125">
              <span
                className="grid h-450 w-450 shrink-0 place-items-center rounded-field bg-action-accent-subtle text-action-primary"
                aria-hidden="true"
              >
                <link.icon className="h-icon-md w-icon-md" />
              </span>
              <p className="text-overline text-action-primary">{link.label}</p>
            </div>
            <p className="mt-150 break-all text-body font-medium text-text-primary">{link.value}</p>
            <p className="mt-75 text-body-sm text-text-secondary">{link.description}</p>
            <ButtonLink
              href={link.href}
              target={link.href.startsWith("http") ? "_blank" : undefined}
              rel={link.href.startsWith("http") ? "noopener noreferrer" : undefined}
              variant="secondary"
              size="sm"
              className="mt-200 self-start"
            >
              {link.cta}
              {link.href.startsWith("http") && <span className="sr-only">(opens in a new tab)</span>}
            </ButtonLink>
          </CardBody>
        </Card>
      ))}
    </>
  );
}

export default function ContactPage() {
  return (
    <Section className="pt-800 sm:pt-1000">
      <h1 className="font-display text-h1 font-bold text-text-primary">Contact</h1>
      <p className="mt-200 max-w-measure-narrow text-body-lg text-text-secondary">
        Open to full-time and contract product design roles. Reach out and I usually reply within a couple of
        days.
      </p>

      {TURNSTILE_SITE_KEY ? (
        // With the form: form on the left, the other ways to reach me stacked on the right (form first on phones).
        <div className="mt-500 grid grid-cols-1 gap-600 lg:grid-cols-aside-end lg:gap-x-700">
          <div className="max-w-measure">
            <ContactForm siteKey={TURNSTILE_SITE_KEY} />
          </div>
          <div className="grid grid-cols-1 content-start gap-300 sm:grid-cols-2 lg:grid-cols-1">
            <ContactCards />
          </div>
        </div>
      ) : (
        <div className={cn("mt-500 grid grid-cols-1 gap-300 sm:grid-cols-2", CONTACT_LINKS.length > 2 ? "lg:max-w-container-narrow lg:grid-cols-3" : "sm:max-w-measure")}>
          <ContactCards />
        </div>
      )}
    </Section>
  );
}
