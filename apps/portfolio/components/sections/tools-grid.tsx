import { DAILY_TOOLS, SKILLS, TOOL_GROUPS, type Tool } from "@/lib/content";

function ToolLogo({ tool }: { tool: Tool }) {
  if (tool.icon) {
    return (
      <svg
        aria-hidden="true"
        focusable="false"
        viewBox={tool.icon === "vscode" ? "0 0 128 128" : "0 0 24 24"}
        className="h-icon-md w-icon-md shrink-0 fill-current text-text-primary"
      >
        <use href={`/tool-logos.svg#${tool.icon}`} />
      </svg>
    );
  }
  return (
    <span aria-hidden="true" className="flex h-icon-md w-icon-md shrink-0 items-center justify-center font-display text-caption font-bold text-text-primary">
      {tool.mark}
    </span>
  );
}

const ALL_TOOLS = TOOL_GROUPS.flatMap((g) => g.tools);
export const TOOL_COUNT = ALL_TOOLS.length;

/** About → the short row of tools used every day (DAILY_TOOLS), shown before the full list. */
export function DailyTools() {
  const tools = DAILY_TOOLS.map((name) => ALL_TOOLS.find((t) => t.name === name)).filter((t): t is Tool => Boolean(t));
  return (
    <ul className="flex flex-wrap gap-125">
      {tools.map((tool) => (
        <li
          key={tool.name}
          className="inline-flex items-center gap-125 rounded-pill border border-border-default bg-background-surface px-200 py-100 text-body font-medium text-text-primary shadow-surface"
        >
          <ToolLogo tool={tool} />
          {tool.name}
        </li>
      ))}
    </ul>
  );
}

/**
 * About → tools grouped by category, then skills as labels. Static on purpose: 50 logos in a
 * marquee take over a minute to pass and can't be scanned; groups let a reader find "do they
 * know X?" at a glance, and nothing moves (no reduced-motion special case needed).
 */
const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

export function ToolsGrid() {
  return (
    <div className="space-y-500">
      <div className="grid grid-cols-1 gap-x-500 gap-y-400 md:grid-cols-2">
        {TOOL_GROUPS.map((group) => (
          <section key={group.title} aria-labelledby={`tools-${slug(group.title)}`}>
            <h3 id={`tools-${slug(group.title)}`} className="text-overline uppercase text-text-tertiary">
              {group.title}
            </h3>
            <ul className="mt-150 flex flex-wrap gap-100">
              {group.tools.map((tool) => (
                <li
                  key={tool.name}
                  className="inline-flex items-center gap-100 rounded-pill border border-border-default bg-background-surface px-150 py-75 text-body-sm font-medium text-text-primary"
                >
                  <ToolLogo tool={tool} />
                  {tool.name}
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>

      <section aria-labelledby="skills-heading">
        <h3 id="skills-heading" className="font-display text-h4 font-semibold text-text-primary">
          Skills
        </h3>
        <ul className="mt-150 flex flex-wrap gap-100">
          {SKILLS.map((skill) => (
            <li key={skill} className="rounded-pill bg-action-accent-subtle px-150 py-75 text-body-sm font-medium text-action-on-accent-subtle">
              {skill}
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
