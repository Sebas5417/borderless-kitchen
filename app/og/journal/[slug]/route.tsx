import { ImageResponse } from "next/og";
import { allStories } from "contentlayer/generated";

/**
 * Share-preview title card for journal pages whose hero photo is a stand-in
 * from another recipe (frontmatter `ogCard: true`). A pinned or shared
 * Three Kings' Day guide should not preview as short-rib tacos.
 */
export const dynamic = "force-static";

export function generateStaticParams() {
  return allStories.filter((s) => s.ogCard).map((s) => ({ slug: s.slug }));
}

const CUISINE_LABEL: Record<string, string> = {
  japanese: "Japanese",
  korean: "Korean",
  mexican: "Mexican",
  italian: "Italian",
};

export async function GET(
  _req: Request,
  { params }: { params: Promise<{ slug: string }> },
) {
  const { slug } = await params;
  const story = allStories.find((s) => s.slug === slug && s.ogCard);
  if (!story) return new Response("Not found", { status: 404 });

  const cuisine = story.themes.map((t) => CUISINE_LABEL[t]).find(Boolean);
  const eyebrow = [cuisine, story.themes.includes("seasonal") ? "Seasonal food guide" : "Food guide"]
    .filter(Boolean)
    .join(" · ");
  const title = story.metaTitle ?? story.title;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#1A1A1A",
          color: "#FFFCF7",
          padding: "72px 80px",
        }}
      >
        <div style={{ display: "flex", fontSize: 26, letterSpacing: 6, textTransform: "uppercase", color: "#E8B4A0" }}>
          {eyebrow}
        </div>
        <div style={{ display: "flex", fontSize: title.length > 55 ? 64 : 76, lineHeight: 1.1, fontWeight: 700 }}>
          {title}
        </div>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", fontSize: 26 }}>
          <div style={{ display: "flex", color: "rgba(255,252,247,0.7)" }}>borderlesskitchenseries.com</div>
          <div style={{ display: "flex", width: 120, height: 6, background: "#B11226" }} />
        </div>
      </div>
    ),
    { width: 1200, height: 630 },
  );
}
