import { ImageResponse } from "next/og";
import { site } from "@/content/site";

export const dynamic = "force-static";

export function GET() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#FAF8F4", color: "#1B1B1B", padding: 80, fontFamily: "Georgia, serif" }}>
        <div style={{ fontSize: 28, color: "#A53F25", letterSpacing: 2 }}>NILOTPAL GUHA</div>
        <div style={{ fontSize: 76, lineHeight: 1.1, maxWidth: 900 }}>{site.headline}</div>
        <div style={{ fontSize: 28, color: "#5E5A53" }}>Security monitoring · Linux systems · Edge computing</div>
      </div>
    ),
    { width: 1200, height: 630 },
  );
}
