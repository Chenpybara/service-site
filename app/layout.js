import "./globals.css";
import { siteContent } from "./content";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://example.com";

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: siteContent.seo.title,
  description: siteContent.seo.description,
  keywords: [
    "AI 自动化服务",
    "网站开发服务",
    "效率工具定制",
    "个人服务网站",
    "Next.js",
    "Tailwind CSS"
  ],
  openGraph: {
    title: siteContent.seo.title,
    description: siteContent.seo.description,
    url: siteUrl,
    siteName: siteContent.brand.name,
    locale: "zh_CN",
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    title: siteContent.seo.title,
    description: siteContent.seo.description
  }
};

export default function RootLayout({ children }) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
