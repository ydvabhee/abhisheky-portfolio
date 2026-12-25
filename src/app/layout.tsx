import type { Metadata } from "next";
import { DM_Sans, Gaegu, Kalam } from "next/font/google";
import "./globals.css";
import metadataJson from "@/data/metadata.json";

const sans = DM_Sans({ subsets: ["latin"], variable: "--font-dm-sans" });
const hand = Gaegu({ subsets: ["latin"], weight: ["400", "700"], variable: "--font-gaegu" });
// The hand-written greeting in the hero (Hindi and Latin scripts).
const kalam = Kalam({ subsets: ["latin", "devanagari"], weight: "700", variable: "--font-kalam" });

export const metadata: Metadata = {
  metadataBase: new URL('https://abhisheky.me'),
  title: "Abhishek K. Yadav, software engineer",
  description: metadataJson.site.description,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${sans.variable} ${hand.variable} ${kalam.variable}`}>
      <body className="font-sans antialiased">
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Person",
              "name": metadataJson.hero.firstName + " " + metadataJson.hero.lastName,
              "url": "https://abhisheky.me",
              "jobTitle": metadataJson.hero.role,
              "sameAs": [
                metadataJson.contact.linkedin.url
              ]
            })
          }}
        />
      </body>
    </html>
  );
}
