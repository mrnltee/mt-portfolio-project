import { CalendarDays, Mail } from "lucide-react";
import { Avatar } from "@/components/ui/avatar";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/layout/container";
import { BOOKING_URL, CV_URL, EMAIL } from "@/lib/site";
import { cn } from "@/lib/utils";

/**
 * The closing call to action: who to contact and how, with the address visible (a mailto
 * link alone fails on machines without a mail client). Used at the end of the home page,
 * About and every case study.
 */
export function ContactBand({ className, headingLevel = "h2" }: { className?: string; headingLevel?: "h2" | "h3" }) {
  const Heading = headingLevel;
  return (
    <section aria-labelledby="contact-band-heading" className={cn("py-600 sm:py-800", className)}>
      <Container>
        <div className="flex flex-col gap-400 rounded-container bg-background-inverse p-350 text-text-inverse sm:p-500 lg:flex-row lg:items-center lg:gap-600 lg:p-700">
          <Avatar src="/mernel-avatar-head.png" alt="" size={96} loading="eager" className="h-1000 w-1000 shrink-0 bg-background-surface-subtle sm:h-1200 sm:w-1200" />
          <div className="flex-1">
            <p className="text-overline uppercase text-text-inverse/80">Let&apos;s talk</p>
            <Heading id="contact-band-heading" className="mt-100 text-balance font-display text-h2 font-bold text-text-inverse">
              Hiring for complex product work?
            </Heading>
            <p className="mt-150 max-w-measure-narrow text-body-lg text-text-inverse/80">
              Open to full-time and contract roles, remote or relocation. I usually reply within two business days.
            </p>
          </div>
          <div className="flex flex-col gap-200 lg:items-end">
            <a href={`mailto:${EMAIL}`} className="focus-ring inline-flex items-center gap-125 rounded-field font-display text-h4 font-semibold text-text-inverse underline-offset-50 hover:underline">
              <Mail className="h-icon-md w-icon-md" aria-hidden="true" />
              {EMAIL}
            </a>
            <div className="flex flex-col gap-150 sm:flex-row sm:flex-wrap lg:justify-end">
              <ButtonLink href="/contact">Send a message</ButtonLink>
              {BOOKING_URL && (
                <ButtonLink href={BOOKING_URL} target="_blank" rel="noopener noreferrer" variant="on-dark">
                  <CalendarDays className="h-icon-sm w-icon-sm" aria-hidden="true" />
                  Book a call
                  <span className="sr-only">(opens Google Calendar in a new tab)</span>
                </ButtonLink>
              )}
              <ButtonLink href={CV_URL} download variant="on-dark">
                Download CV
              </ButtonLink>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
