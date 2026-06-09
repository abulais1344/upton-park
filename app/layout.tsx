import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Upton Park Snooker Centre | London's Premier Snooker Club Est. 1985",
  description:
    "25 snooker & pool tables, open 24 hours. London's home of snooker since 1985. Located at 358-362 Green St, London E13 9AP.",
  keywords:
    "snooker london, pool hall london, upton park snooker, snooker club east london",
  openGraph: {
    title: "Upton Park Snooker Centre | London's Premier Snooker Club",
    description:
      "25 snooker & pool tables, open 24 hours. London's home of snooker since 1985.",
    type: "website",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "SportsActivityLocation",
  name: "Upton Park Snooker Centre",
  address: {
    "@type": "PostalAddress",
    streetAddress: "358-362 Green St",
    addressLocality: "London",
    postalCode: "E13 9AP",
    addressCountry: "GB",
  },
  telephone: "+442084713638",
  openingHours: "Mo-Su 00:00-23:59",
  geo: {
    "@type": "GeoCoordinates",
    latitude: 51.5328,
    longitude: 0.0382,
  },
  url: "https://uptonparksnooker.co.uk",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="antialiased bg-[#0a0a0a] text-[#f5f5f5]">
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
