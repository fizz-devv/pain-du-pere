import type { Metadata } from "next";
import {
  Bricolage_Grotesque,
  Newsreader,
  Plus_Jakarta_Sans,
} from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { MobileStickyBar } from "@/components/MobileStickyBar";
import { PDP, SITE_URL } from "@/data/pdp";

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-bricolage",
  display: "swap",
});

const newsreader = Newsreader({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-newsreader",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Pain du Père (PDP) — Maison mère du pain perdu à Lille",
    template: "%s · Pain du Père Lille",
  },
  description:
    "Pains perdus salés, brioches perdues sucrées et foodbike privatisable à Lille. Boutique au 6 rue des Ponts de Comines (Vieux-Lille) · Pain de Tourcoing & sourcing < 40 km.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "fr_FR",
    url: SITE_URL,
    siteName: "Pain du Père (PDP) — Lille",
    title: "Pain du Père (PDP) — Maison mère du pain perdu à Lille",
    description:
      "Pains perdus salés, brioches perdues sucrées et foodbike privatisable au 6 rue des Ponts de Comines, 59800 Lille.",
    images: [
      {
        url: "/images/hero-trio-pains-perdus.jpg",
        width: 2880,
        height: 1620,
        alt: "Trois pains perdus salés signés Pain du Père à Lille",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Pain du Père (PDP) — Maison mère du pain perdu à Lille",
    description:
      "6 rue des Ponts de Comines, 59800 Lille · Pains perdus salés, brioches perdues sucrées & foodbike privatisable.",
    images: ["/images/hero-trio-pains-perdus.jpg"],
  },
};

const restaurantJsonLd = {
  "@context": "https://schema.org",
  "@type": "Restaurant",
  name: "Pain du Père (PDP)",
  alternateName: "Pain du père - PDP - Pain perdu",
  description:
    "Maison mère du pain perdu à Lille : pains perdus salés, brioches perdues sucrées, salades et foodbike événementiel.",
  url: SITE_URL,
  image: `${SITE_URL}/images/hero-trio-pains-perdus.jpg`,
  logo: `${SITE_URL}/images/logo-pdp.png`,
  telephone: "+33365677223",
  email: PDP.contact.email,
  servesCuisine: ["Française", "Pain perdu", "Street food", "Brunch"],
  priceRange: "€€",
  address: {
    "@type": "PostalAddress",
    streetAddress: PDP.address.street,
    postalCode: PDP.address.postalCode,
    addressLocality: PDP.address.city,
    addressCountry: "FR",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: PDP.address.lat,
    longitude: PDP.address.lng,
  },
  hasMap: PDP.links.googleMaps,
  hasMenu: `${SITE_URL}/la-carte`,
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Tuesday", "Wednesday", "Thursday"],
      opens: "10:00",
      closes: "18:30",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Friday", "Saturday"],
      opens: "10:00",
      closes: "21:00",
    },
  ],
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: PDP.rating.numericValue,
    reviewCount: PDP.rating.count,
    bestRating: 5,
  },
  sameAs: [
    PDP.links.instagram,
    PDP.links.deliveroo,
    PDP.links.sumupBookings,
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="fr"
      className={`${bricolage.variable} ${newsreader.variable} ${jakarta.variable}`}
    >
      <body className="flex min-h-screen flex-col bg-[#F5F0E4] text-[#3E1C0A]">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(restaurantJsonLd) }}
        />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <MobileStickyBar />
      </body>
    </html>
  );
}
