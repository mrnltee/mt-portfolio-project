import { Container } from "@/components/layout/container";
import { EMPLOYERS } from "@/lib/content";

/**
 * Employer logos on a dark plate, early on the home page as proof of experience.
 * Shown newest → oldest so recent anchors (Actimai, IBM) lead the strip; `EMPLOYERS`
 * stays oldest → newest for the About timeline. Logos render white to match About.
 */
export function TeamsStrip() {
  const recentFirst = [...EMPLOYERS].reverse();
  return (
    <section aria-labelledby="teams-heading" className="pt-150 sm:pt-250">
      <Container>
        <div className="flex flex-col gap-250 rounded-container bg-background-logo-plate px-300 py-300 sm:px-500 lg:flex-row lg:items-center lg:justify-between lg:gap-500">
          <h2 id="teams-heading" className="shrink-0 text-overline uppercase text-text-on-logo-plate lg:max-w-logo-wide">
            Teams I&apos;ve worked with
          </h2>
          <ul className="flex flex-wrap items-center gap-x-350 gap-y-250 lg:flex-nowrap lg:justify-between lg:gap-x-300">
            {recentFirst.map((e) => (
              <li key={e.name} className="flex h-350 items-center">
                {e.logo ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={e.logo} alt={e.name} className="h-full max-h-logo w-auto max-w-logo object-contain opacity-90 [filter:brightness(0)_invert(1)]" />
                ) : (
                  <span className="font-display text-body font-semibold lowercase text-text-on-logo-plate">
                    {e.wordmark}
                    <span className="sr-only"> ({e.name})</span>
                  </span>
                )}
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
