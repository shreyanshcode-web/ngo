import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";
import { SmoothScrollProvider } from "@/components/providers/smooth-scroll";
import { LayoutEffects } from "@/components/providers/layout-effects";

const playfair = Playfair_Display({
  variable: "--font-display",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700", "800", "900"],
});

const inter = Inter({
  variable: "--font-body",
  subsets: ["latin"],
  display: "swap",
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Triveni Sansthan — Empowering Lives, Uplifting Communities",
  description:
    "Triveni Sansthan is dedicated to empowering communities across India through education, healthcare, agriculture, and sustainable development. Join us in creating lasting change.",
  keywords: [
    "NGO",
    "non-profit",
    "charity",
    "education",
    "healthcare",
    "agriculture",
    "community development",
    "Triveni Sansthan",
    "India",
    "rural development",
    "women empowerment",
  ],
  openGraph: {
    title: "Triveni Sansthan — Empowering Lives, Uplifting Communities",
    description:
      "Empowering communities across India through education, healthcare, agriculture, and sustainable development.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-cream text-charcoal">
        <LayoutEffects />
        <SmoothScrollProvider>{children}</SmoothScrollProvider>
      </body>
    </html>
  );
}
