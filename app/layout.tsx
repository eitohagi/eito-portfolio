import type { Metadata } from "next";
import AdobeFonts from "./components/AdobeFonts";
import TuningPanel from "./components/TuningPanel";
import { adobeFontsProjectId, designCss } from "./design";
import { isDev, site } from "./site";
import "./globals.css";

const title = `${site.name} | ${site.nameEn}`;
const description = `${site.nameJa}（${site.nameEn}）は、${site.statement}`;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: title,
    template: `%s | ${site.nameJa} ${site.nameEn}`,
  },
  description,
  keywords: [site.nameJa, "萩 栄斗", site.nameEn, site.name, "アーティスト"],
  authors: [{ name: site.nameJa, url: site.url }],
  creator: site.nameJa,
  openGraph: {
    title,
    description,
    siteName: site.name,
    type: "website",
    locale: "ja_JP",
    images: ["/posters/star-flower.jpg"],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/posters/star-flower.jpg"],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    // Adobe Fonts と調整パネルが <html> の属性を書き換えるため警告を抑える
    <html lang="ja" suppressHydrationWarning>
      <head>
        <style dangerouslySetInnerHTML={{ __html: designCss }} />
      </head>
      <body>
        {children}
        {adobeFontsProjectId && <AdobeFonts projectId={adobeFontsProjectId} />}
        {isDev && <TuningPanel />}
      </body>
    </html>
  );
}
