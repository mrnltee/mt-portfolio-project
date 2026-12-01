// Copies the design-system component sources into public/source/ so /design-system can offer them
// as downloads (static export: there is no server to read the files at request time).
// Runs before `dev` and `build` (see package.json). The output is generated and git-ignored.
import { cpSync, mkdirSync, readdirSync, rmSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const app = join(dirname(fileURLToPath(import.meta.url)), "..");
const out = join(app, "public", "source");

rmSync(out, { recursive: true, force: true });
mkdirSync(join(out, "ui"), { recursive: true });
mkdirSync(join(out, "lib"), { recursive: true });

const files = readdirSync(join(app, "components", "ui")).filter((f) => f.endsWith(".tsx"));
for (const f of files) cpSync(join(app, "components", "ui", f), join(out, "ui", f));
cpSync(join(app, "lib", "utils.ts"), join(out, "lib", "utils.ts"));

console.log(`copy-ui-source: ${files.length} components + lib/utils.ts → public/source/`);
