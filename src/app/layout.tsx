import type { Metadata } from "next";
import { Baloo_Tamma_2, DM_Sans, Gaegu, Kalam, Klee_One, Mali, ZCOOL_KuaiLe } from "next/font/google";
import "./globals.css";
import metadataJson from "@/data/metadata.json";

const sans = DM_Sans({ subsets: ["latin"], variable: "--font-dm-sans" });
const hand = Gaegu({ subsets: ["latin"], weight: ["400", "700"], variable: "--font-gaegu" });
// The hand-written greeting in the hero (Hindi and Latin scripts).
const kalam = Kalam({ subsets: ["latin", "devanagari"], weight: "700", variable: "--font-kalam" });
// One greeting each (Japanese, Chinese, Thai, Kannada). Not preloaded: the browser
// fetches only the glyph slices a greeting needs, when it first appears.
const klee = Klee_One({ weight: "600", preload: false, variable: "--font-klee" });
const zcool = ZCOOL_KuaiLe({ weight: "400", preload: false, variable: "--font-zcool" });
const mali = Mali({ weight: "700", subsets: ["thai"], preload: false, variable: "--font-mali" });
const baloo = Baloo_Tamma_2({ weight: "700", subsets: ["kannada"], preload: false, variable: "--font-baloo" });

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
    <html lang="en" className={[sans, hand, kalam, klee, zcool, mali, baloo].map((f) => f.variable).join(" ")}>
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
