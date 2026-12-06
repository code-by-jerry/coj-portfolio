import { ImageResponse } from "next/og";
import { site } from "@/content/site";

export const alt = `${site.name} — ${site.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

async function loadGoogleFont(family: string, weight: number): Promise<ArrayBuffer | null> {
  try {
    const query = `https://fonts.googleapis.com/css2?family=${encodeURIComponent(family)}:wght@${weight}&display=swap`;
    const cssResponse = await fetch(query, {
      headers: {
        // Legacy Safari UA prompts Google Fonts to serve .ttf instead of .woff2 for Satori.
        "User-Agent":
          "Mozilla/5.0 (Macintosh; U; Intel Mac OS X 10_6_8; de-at) AppleWebKit/533.21.1 (KHTML, like Gecko) Version/5.0.5 Safari/533.21.1",
      },
      signal: AbortSignal.timeout(3000),
    });
    if (!cssResponse.ok) return null;

    const css = await cssResponse.text();
    const match = css.match(/src:\s*url\(([^)]+)\)\s*format\(['"]?truetype['"]?\)/i);
    if (!match?.[1]) return null;

    const fontResponse = await fetch(match[1], {
      signal: AbortSignal.timeout(3000),
    });
    if (!fontResponse.ok) return null;

    return await fontResponse.arrayBuffer();
  } catch {
    return null;
  }
}

export default async function Image() {
  const [spaceGrotesk, ibmPlexMono] = await Promise.all([
    loadGoogleFont("Space Grotesk", 500),
    loadGoogleFont("IBM Plex Mono", 400),
  ]);

  const fonts: NonNullable<ConstructorParameters<typeof ImageResponse>[1]>["fonts"] = [];

  if (spaceGrotesk) {
    fonts.push({
      name: "Space Grotesk",
      data: spaceGrotesk,
      style: "normal",
      weight: 500,
    });
  }

  if (ibmPlexMono) {
    fonts.push({
      name: "IBM Plex Mono",
      data: ibmPlexMono,
      style: "normal",
      weight: 400,
    });
  }

  const displayFont = spaceGrotesk ? "Space Grotesk, sans-serif" : "sans-serif";
  const monoFont = ibmPlexMono ? "IBM Plex Mono, monospace" : "monospace";

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          backgroundColor: "#0b0c0d",
          color: "#f1efe9",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          fontFamily: displayFont,
        }}
      >
        <div
          style={{
            display: "flex",
            fontFamily: monoFont,
            fontSize: 18,
            letterSpacing: "0.14em",
            textTransform: "uppercase",
            color: "#989790",
          }}
        >
          {site.role.toUpperCase()}
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            fontSize: 96,
            fontWeight: 500,
            lineHeight: 0.94,
            letterSpacing: "-0.04em",
            textTransform: "uppercase",
            color: "#f1efe9",
          }}
        >
          <span>IDEA IN,</span>
          <span>PRODUCT OUT.</span>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            paddingTop: 28,
            borderTop: "1px solid rgba(241, 239, 233, 0.18)",
            fontFamily: monoFont,
            fontSize: 18,
            letterSpacing: "0.12em",
            textTransform: "uppercase",
            color: "#f1efe9",
          }}
        >
          <span>{site.name.toUpperCase()}</span>
          <span style={{ color: "#989790" }}>{site.domain}</span>
        </div>
      </div>
    ),
    {
      ...size,
      ...(fonts.length > 0 ? { fonts } : {}),
    },
  );
}
