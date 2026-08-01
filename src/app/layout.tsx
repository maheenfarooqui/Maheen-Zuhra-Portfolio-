import type { Metadata } from "next";
import { spaceGrotesk, inter } from "@/lib/fonts";
import { site } from "@/lib/constants/site";
import { LenisProvider } from "@/components/providers/LenisProvider";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { PersonJsonLd } from "@/components/seo/PersonJsonLd";
import { BackgroundEffects } from "@/components/shared/BackgroundEffects";
import { Cursor } from "@/components/shared/Cursor";
// @ts-expect-error
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: site.title,
    template: `%s — ${site.name}`,
  },
  description: site.description,
  openGraph: {
    title: site.title,
    description: site.description,
    url: site.url,
    siteName: site.name,
    type: "website",
    images: [
      { url: "/og/default.jpg", width: 1200, height: 630, alt: site.title },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: site.title,
    description: site.description,
    images: ["/og/default.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${spaceGrotesk.variable} ${inter.variable}`}>
      <body className="bg-bg font-body text-text-primary antialiased">
        <PersonJsonLd />
        <LenisProvider>
          <BackgroundEffects />
          <Cursor />
          <div className="relative z-10">
            <Header />
            {children}
            <Footer />
          </div>
        </LenisProvider>
      </body>
    </html>
  );
}
