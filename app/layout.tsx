import type { Metadata, Viewport } from "next";
import { Newsreader, JetBrains_Mono, Cinzel, Cinzel_Decorative } from "next/font/google";
import { site } from "@/content/site";
import { getSiteUrl, ogImages } from "@/lib/site-url";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import HeroAtmosphere from "@/components/HeroAtmosphere";
import CommandPalette from "@/components/CommandPalette";
import Spotlight from "@/components/Spotlight";
import { getPosts } from "@/lib/blog";
import "./globals.css";

const newsreader = Newsreader({ subsets: ["latin"], variable: "--font-newsreader", display: "swap" });
const jetbrains = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jetbrains", display: "swap" });
// Dark theme display faces (from css/style.css). Self-hosted by next/font at build time: no runtime request to Google.
const cinzel = Cinzel({ subsets: ["latin"], variable: "--font-cinzel", display: "swap" });
const cinzelDecorative = Cinzel_Decorative({ subsets: ["latin"], weight: ["400", "700"], variable: "--font-cinzel-decorative", display: "swap" });

const siteUrl = getSiteUrl();

export const metadata: Metadata = {
  ...(siteUrl ? { metadataBase: new URL(siteUrl) } : {}),
  title: { default: site.title, template: `%s — ${site.name}` },
  description: site.description,
  openGraph: { type: "website", siteName: site.name, title: site.title, description: site.description, images: ogImages() },
  twitter: { card: "summary_large_image", title: site.title, description: site.description, images: ogImages() },
  alternates: { types: { "application/rss+xml": "/rss.xml" } },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  colorScheme: "light dark",
};

// Applies the theme before first paint to avoid a flash. A saved choice wins;
// otherwise the site defaults to the dark (Kalki arcane terminal) theme.
const themeScript = `var t="dark";try{var s=localStorage.getItem("theme");if(s==="light"||s==="dark")t=s}catch(e){}document.documentElement.dataset.theme=t`;

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const posts = (await getPosts()).map((p) => ({ title: p.title, slug: p.slug }));
  return (
    <html lang="en" className={`${newsreader.variable} ${jetbrains.variable} ${cinzel.variable} ${cinzelDecorative.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <a href="#main" className="skip">Skip to content</a>
        <div className="scroll-progress" aria-hidden="true" />
        <Header />
        <main id="main">
          <div className="page-fx" aria-hidden="true"><HeroAtmosphere /></div>
          {children}
        </main>
        <Footer />
        <CommandPalette posts={posts} />
        <Spotlight />
      </body>
    </html>
  );
}
