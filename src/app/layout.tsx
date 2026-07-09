import type { Metadata } from "next";
import { cookies } from "next/headers";
import "./globals.css";
import { ThemeStyleProvider } from "@/lib/theme";
import { SITE_STYLE_COOKIE, DEFAULT_SITE_STYLE, type SiteStyle } from "@/lib/site-style";
import { SiteChrome } from "@/components/site-chrome";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: `${site.name} — ${site.role}`,
  description: site.bio,
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const cookieStore = await cookies();
  const raw = cookieStore.get(SITE_STYLE_COOKIE)?.value;
  const initialStyle: SiteStyle =
    raw === "terminal" || raw === "editorial" ? raw : DEFAULT_SITE_STYLE;

  return (
    <html lang="en" data-style={initialStyle}>
      <body>
        <ThemeStyleProvider initialStyle={initialStyle}>
          <SiteChrome>{children}</SiteChrome>
        </ThemeStyleProvider>
      </body>
    </html>
  );
}
