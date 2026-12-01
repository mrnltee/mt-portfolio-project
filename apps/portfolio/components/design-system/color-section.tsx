import metadata from "@mt/tokens/metadata";
import { CopyValue, RampSwatch } from "./copy-swatch";
import { SITE_ACCENT } from "@/lib/site";

/**
 * Documents the @mt/tokens color system. All names, relationships and resolved
 * values come from `@mt/tokens/metadata` (single source of truth); live swatches
 * render through the `--mt-*` CSS variables, so they update with the theme toggle.
 */
interface Tok {
  name: string;
  path: string[];
  type?: string;
  tier?: string;
  reference?: string;
  cssVar: string;
  values: Record<string, string>;
}
const tokens = (metadata as { tokens: Tok[] }).tokens;
const cleanRef = (r?: string) => (r ? r.replace(/[{}]/g, "") : "—");

function PrimitiveScale({ title, ramp }: { title: string; ramp: string }) {
  const steps = tokens
    .filter((t) => t.tier === "primitive" && t.type === "color" && t.path[0] === "color" && t.path[1] === ramp && t.path.length === 3)
    .sort((a, b) => Number(a.path[2]) - Number(b.path[2]));
  if (!steps.length) return null;
  return (
    <div>
      <div className="flex items-baseline gap-2">
        <h3 className="font-display text-h4 font-semibold text-text-primary">{title}</h3>
        <span className="font-mono text-caption text-text-tertiary">{ramp}</span>
      </div>
      {/* One copyable ramp pattern for every palette. 7 columns on phones, one row from sm up. */}
      <div className="mt-4 grid grid-cols-7 gap-x-1.5 gap-y-3 sm:grid-flow-col sm:grid-cols-none sm:auto-cols-fr">
        {steps.map((t) => (
          <RampSwatch key={t.name} ramp={ramp} step={t.path[2]} hex={t.values["a-light"]} />
        ))}
      </div>
    </div>
  );
}

const RAMPS: [string, string][] = [
  ["Neutral", "sand"],
  ["Accent", SITE_ACCENT],
  ["Success", "green"],
  ["Warning", "amber"],
  ["Error", "red"],
];

export function ColorSection() {
  const semantic = tokens.filter((t) => t.tier === "semantic" && t.type === "color" && t.path[0] === "color");
  return (
    <div className="space-y-14">
      <div>
        <p className="max-w-2xl text-body text-text-secondary">
          Colors follow the <strong className="text-text-primary">Primitive → Brand → Semantic</strong> architecture from{" "}
          <code className="rounded bg-background-surface-subtle px-1.5 py-0.5 text-caption text-text-primary">@mt/tokens</code>. Primitives
          are the raw ramps; semantic tokens map a role to a brand/primitive value per theme, so the same token resolves
          differently in light and dark. Toggle the theme switcher to see the semantic swatches update live.{" "}
          <strong className="text-text-primary">Click any swatch or value to copy it.</strong>
        </p>
      </div>

      <div className="space-y-10">
        {RAMPS.map(([label, ramp]) => (
          <PrimitiveScale key={ramp} title={label} ramp={ramp} />
        ))}
      </div>

      <div>
        <h3 className="font-display text-h4 font-semibold text-text-primary">Semantic tokens</h3>
        <p className="mt-2 max-w-2xl text-body-sm text-text-secondary">
          Swatches render via{" "}
          <code className="rounded bg-background-surface-subtle px-1.5 py-0.5 text-caption text-text-primary">var(--mt-color-*)</code> —
          live-updating with the theme toggle. Light / dark values and the brand/primitive each token references come from{" "}
          <code className="rounded bg-background-surface-subtle px-1.5 py-0.5 text-caption text-text-primary">@mt/tokens/metadata</code>.
        </p>
        <div className="mt-6 overflow-x-auto">
          <table className="w-full min-w-[720px] border-collapse text-left text-body-sm">
            <thead>
              <tr className="border-b border-border-default text-caption uppercase tracking-wide text-text-secondary">
                <th className="py-2 pr-4 font-medium">Swatch</th>
                <th className="py-2 pr-4 font-medium">Token</th>
                <th className="py-2 pr-4 font-medium">Light</th>
                <th className="py-2 pr-4 font-medium">Dark</th>
                <th className="py-2 font-medium">References</th>
              </tr>
            </thead>
            <tbody>
              {semantic.map((t) => (
                <tr key={t.name} className="border-b border-border-default/60">
                  <td className="py-3 pr-4">
                    <div className="h-8 w-8 rounded-field border border-border-default" style={{ backgroundColor: `var(${t.cssVar})` }} aria-hidden="true" />
                  </td>
                  <td className="py-3 pr-4 font-mono text-caption text-text-primary">
                    <CopyValue value={`var(${t.cssVar})`} what={t.cssVar}>
                      {t.cssVar}
                    </CopyValue>
                  </td>
                  <td className="py-3 pr-4 text-text-secondary">
                    <CopyValue value={t.values["a-light"]} what={`${t.cssVar} (light)`} />
                  </td>
                  <td className="py-3 pr-4 text-text-secondary">
                    <CopyValue value={t.values["a-dark"]} what={`${t.cssVar} (dark)`} />
                  </td>
                  <td className="py-3 font-mono text-caption text-text-secondary">{cleanRef(t.reference)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
