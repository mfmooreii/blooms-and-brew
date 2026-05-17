import type { Metadata } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({ variable: "--font-heading", subsets: ["latin"], weight: ["400", "600"] });
const inter = Inter({ variable: "--font-body", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Blooms & Brew | Coffee Shop + Bloom Bar | Corpus Christi, TX",
  description: "A coffee shop and bloom bar on the Southside of Corpus Christi. 5922 Yorktown Blvd #112.",
  keywords: ["Blooms and Brew", "coffee shop Corpus Christi", "bloom bar Corpus Christi", "coffee Southside Corpus Christi"],
  metadataBase: new URL("https://bloomsandbrewcc.com"),
  openGraph: {
    title: "Blooms & Brew | Coffee + Bloom Bar | Corpus Christi",
    description: "A coffee shop and bloom bar on the Southside of Corpus Christi, TX.",
    images: [{ url: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=1200&q=80", width: 1200, height: 630 }],
  },
  robots: { index: true, follow: true },
};

const schema = {
  "@context": "https://schema.org",
  "@type": "CafeOrCoffeeShop",
  name: "Blooms & Brew",
  address: { "@type": "PostalAddress", streetAddress: "5922 Yorktown Blvd #112", addressLocality: "Corpus Christi", addressRegion: "TX", postalCode: "78414" },
  openingHoursSpecification: [
    { "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday", "Tuesday", "Wednesday"], opens: "07:00", closes: "14:00" },
    { "@type": "OpeningHoursSpecification", dayOfWeek: ["Thursday", "Friday"], opens: "07:00", closes: "17:00" },
    { "@type": "OpeningHoursSpecification", dayOfWeek: ["Saturday"], opens: "08:00", closes: "16:00" },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${cormorant.variable} ${inter.variable}`}>
      <head>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      </head>
      <body className="bg-stone-50 text-stone-800">{children}</body>
    </html>
  );
}
