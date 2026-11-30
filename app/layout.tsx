import type { Metadata, Viewport } from "next";
import { Inter, Source_Serif_4 } from "next/font/google";
import "./globals.css";
import { ContactProvider } from "@/components/ContactProvider";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { profile } from "@/lib/profile";
import { getOptionalAssets } from "@/lib/assets";

const sans = Inter({ subsets: ["latin"], variable: "--font-sans", display: "swap" });
const serif = Source_Serif_4({ subsets: ["latin"], variable: "--font-serif", display: "swap" });

const description = `${profile.title}. Executive portfolio and case studies in market entry, medical distribution, and enterprise systems.`;

export const metadata: Metadata = {
  metadataBase: new URL(profile.siteUrl),
  title: { default: `${profile.name} | Executive Portfolio`, template: `%s | ${profile.name}` },
  description,
  openGraph: {
    type: "website",
    siteName: `${profile.name} | Executive Portfolio`,
    title: `${profile.name} | Executive Portfolio`,
    description,
    url: "/",
    locale: "en_US",
  },
  twitter: { card: "summary_large_image", title: `${profile.name} | Executive Portfolio`, description },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#09090b" },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const { photoSrc } = getOptionalAssets();
  return (
    <html lang="en" className={`${sans.variable} ${serif.variable}`}>
      <body className="font-sans">
        <ContactProvider>
          <Navbar photoSrc={photoSrc} />
          <main>{children}</main>
          <Footer />
        </ContactProvider>
      </body>
    </html>
  );
}
