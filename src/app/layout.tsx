import type { Metadata } from "next";
import "./globals.css";
import { Providers, SiteShell } from "@/components/site-shell";

export const metadata: Metadata = {
  title: "MS Solutions | SEO, Google Ads & Local Growth",
  description: "Premium digital marketing agency focused on SEO, Google Ads, and local business growth."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <Providers>
          <SiteShell>{children}</SiteShell>
        </Providers>
      </body>
    </html>
  );
}
