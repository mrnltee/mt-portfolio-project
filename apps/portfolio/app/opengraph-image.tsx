import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";
import tokenMetadata from "@mt/tokens/metadata";
import { SITE_NAME, SITE_URL } from "@/lib/site";

// The link preview (og:image) for every page: LinkedIn, Slack, email and messaging apps show it when the
// site is shared. Drawn once at build time, so it works with the static export.
export const dynamic = "force-static";
export const alt = `${SITE_NAME}, Product Designer: I design complex software that's easy to use.`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// The renderer can't read CSS variables, so take Brand A light values straight from @mt/tokens.
type TokenEntry = { name: string; values: Record<string, string> };
function token(name: string): string {
  const entry = (tokenMetadata.tokens as TokenEntry[]).find((t) => t.name === name);
  if (!entry) throw new Error(`opengraph-image: token ${name} not found in @mt/tokens metadata`);
  return entry.values["a-light"];
}

const FONT_DIR = path.join(process.cwd(), "assets", "fonts");
const HOST = new URL(SITE_URL).host;

export default async function OpengraphImage() {
  const [display, body, avatar] = await Promise.all([
    readFile(path.join(FONT_DIR, "PlusJakartaSans-Bold.ttf")),
    readFile(path.join(FONT_DIR, "Inter-Regular.ttf")),
    readFile(path.join(process.cwd(), "public", "mernel-avatar-head.png")),
  ]);
  const avatarSrc = `data:image/png;base64,${avatar.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "80px 88px",
          background: token("color-background-canvas"),
          color: token("color-text-primary"),
          fontFamily: "Inter",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", maxWidth: 640 }}>
          <div style={{ fontSize: 26, letterSpacing: 3, color: token("color-text-link"), textTransform: "uppercase" }}>
            Product Designer
          </div>
          <div
            style={{
              marginTop: 24,
              fontFamily: "Plus Jakarta Sans",
              fontSize: 72,
              lineHeight: 1.05,
              letterSpacing: -2,
            }}
          >
            I design complex software that&apos;s easy to use.
          </div>
          <div style={{ marginTop: 40, fontSize: 30, color: token("color-text-secondary") }}>
            {`${SITE_NAME} · ${HOST}`}
          </div>
        </div>
        <img src={avatarSrc} alt="" width={220} height={220} style={{ borderRadius: 9999 }} />
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Plus Jakarta Sans", data: display, weight: 700, style: "normal" },
        { name: "Inter", data: body, weight: 400, style: "normal" },
      ],
    },
  );
}
