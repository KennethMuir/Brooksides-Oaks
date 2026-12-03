import type { Metadata } from "next";
import { Figtree, Roboto, Roboto_Slab } from "next/font/google";
import "./globals.css";
const figtree = Figtree({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
  variable: "--font-figtree",
});

const robotoSlab = Roboto_Slab({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
  variable: "--font-roboto-slab",
});

const roboto = Roboto({
  subsets: ["latin"],
  weight: ["500"],
  display: "swap",
  variable: "--font-roboto",
});

export const metadata: Metadata = {
  title: "BROOKSIDES OAKS | A Life Beautifully Elevated",
  description:
    "Discover BROOKSIDES OAKS, a residential development in Muguga Green, Westlands, Nairobi. Explore residences, lifestyle and the development vision.",
  applicationName: "BROOKSIDES OAKS",
  openGraph: {
    title: "BROOKSIDES OAKS | A Life Beautifully Elevated",
    description: "Discover a considered approach to modern living in Westlands, Nairobi.",
    type: "website",
    locale: "en_KE",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-KE">
      <body className={`${figtree.variable} ${robotoSlab.variable} ${roboto.variable}`}>{children}</body>
    </html>
  );
}
