import type { Metadata, Viewport } from "next";
import { Caveat, Fraunces, Outfit } from "next/font/google";
import { contact } from "@/data/site";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  style: ["normal", "italic"],
  axes: ["opsz"],
  variable: "--font-fraunces",
});
const outfit = Outfit({ subsets: ["latin"], variable: "--font-outfit" });
const caveat = Caveat({ subsets: ["latin"], weight: "600", variable: "--font-caveat" });

export const metadata: Metadata = {
  title: "Ocean Breeze Beach Resort | Sea View Rooms, Pool & Restaurant in Murud, Dapoli",
  description:
    "Ocean Breeze Beach Resort in Murud, Dapoli — colourful sea-view rooms, a swimming pool, garden and authentic Konkan restaurant, just minutes from Murud Beach.",
  icons: { icon: "/images/favicon.svg" },
};

export const viewport: Viewport = { themeColor: "#0a3d55" };

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Resort",
  name: contact.name,
  address: {
    "@type": "PostalAddress",
    streetAddress: "Bhandrawada, Murud Road",
    addressLocality: "Murud, Dapoli",
    addressRegion: "Maharashtra",
    postalCode: "415713",
    addressCountry: "IN",
  },
  telephone: contact.phones.map((p) => p.tel),
  checkinTime: "13:00",
  checkoutTime: "10:30",
  amenityFeature: ["Swimming pool", "Restaurant", "Free parking"].map((name) => ({
    "@type": "LocationFeatureSpecification",
    name,
    value: true,
  })),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${fraunces.variable} ${outfit.variable} ${caveat.variable}`}>
      <body>
        {children}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </body>
    </html>
  );
}
