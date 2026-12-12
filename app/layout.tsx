import type { Metadata, Viewport } from "next";
import { Montserrat, Outfit } from "next/font/google";
import Header from "@/components/Header";
import CookieConsent from "@/components/CookieConsent";
import Footer from "@/components/Footer";
import { googleReviews, site, socials } from "@/lib/site";
import "./globals.css";

// Montserrat for headings and titles, Outfit for body text.
const outfit = Outfit({ subsets: ["latin"], variable: "--font-outfit", display: "swap" });
const montserrat = Montserrat({ subsets: ["latin"], variable: "--font-montserrat", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} | Teesside Property Maintenance`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  verification: {
    google: "CtE8cb7F9_DyTvWL7XEm2exppfSCLAx-zWyXzvfRJEI",
    other: { "facebook-domain-verification": "957wjweimf18cktlbr69h9kpl20jlc" },
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon-32.png", type: "image/png", sizes: "32x32" },
    ],
    apple: "/apple-touch-icon.png",
  },
  openGraph: {
    type: "website",
    siteName: site.name,
    title: site.name,
    description: site.description,
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: `${site.name} logo` }],
    locale: "en_GB",
  },
};

export const viewport: Viewport = {
  themeColor: "#121212",
};

// LocalBusiness structured data, included on every page.
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "HomeAndConstructionBusiness",
  "@id": `${site.url}/#business`,
  name: site.name,
  url: site.url,
  telephone: "+441642989867",
  email: site.email,
  logo: `${site.url}/icon-512.png`,
  image: `${site.url}/og-image.png`,
  description: site.description,
  areaServed: [
    { "@type": "AdministrativeArea", name: "Teesside" },
    ...site.areas.map((name) => ({ "@type": "City", name })),
  ],
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "08:00",
      closes: "16:00",
    },
  ],
  hasMap: googleReviews.url,
  sameAs: [...socials.filter((s) => s.name !== "Google").map((s) => s.url), googleReviews.url],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-GB" className={`${outfit.variable} ${montserrat.variable}`}>
      <body>
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <CookieConsent />
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </body>
    </html>
  );
}
