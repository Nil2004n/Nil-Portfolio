import { ImageResponse } from "next/og";
import { ogKeys, ogText, OG_BRAND } from "@/lib/og";

export const dynamicParams = false;

export async function generateStaticParams() {
  return (await ogKeys()).map((key) => ({ key }));
}

export async function GET(_req: Request, { params }: { params: Promise<{ key: string }> }) {
  const t = await ogText((await params).key);
  if (!t) return new Response("Not found", { status: 404 });
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#06080A", color: "#E8F0E0", padding: 80, fontFamily: "monospace", border: "6px solid #3DFF7A" }}>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 28, color: "#3DFF7A", letterSpacing: 4 }}>
          <span>{"> " + t.label}</span><span>{OG_BRAND}</span>
        </div>
        <div style={{ fontSize: 68, lineHeight: 1.15, maxWidth: 1000 }}>{t.title}</div>
        <div style={{ fontSize: 26, color: "#A3AE9A" }}>Security monitoring · Linux systems · Edge computing</div>
      </div>
    ),
    { width: 1200, height: 630 },
  );
}
