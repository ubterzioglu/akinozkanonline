import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";

import { JsonLd } from "@/components/json-ld";
import { ScrollToTop } from "@/components/scroll-to-top";
import { buildMetadata } from "@/lib/seo";
import {
  buildPersonSchema,
  buildWebSiteSchema,
  buildProfilePageSchema
} from "@/lib/structured-data";

import "./globals.css";

const inter = Inter({
  subsets: ["latin", "latin-ext"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap"
});

export const metadata: Metadata = buildMetadata({
  canonical: "/"
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0A0A0A"
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="text-sm leading-6 text-ink/68 sm:text-base">
        <a
          href="#main-content"
          lang="en"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-accent focus:px-5 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-white"
        >
          Skip to content
        </a>
        <JsonLd
          id="json-ld-global"
          schema={[
            buildPersonSchema(),
            buildWebSiteSchema(),
            buildProfilePageSchema()
          ]}
        />
        {children}
        <ScrollToTop />
      </body>
    </html>
  );
}
