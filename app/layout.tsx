import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/sonner";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

const OG_DESCRIPTION =
  "EV Charging · Solar Energy · Smart Energy Systems. DOE-accredited EV charger installer for homes, condominiums and businesses across the Philippines.";

export const metadata: Metadata = {
  metadataBase: new URL("https://futexenergysolutions.com"),
  openGraph: {
    type: "website",
    url: "https://futexenergysolutions.com",
    siteName: "FUTEX Energy",
    title: "FUTEX Energy — Future-Ready Power Solutions",
    description: OG_DESCRIPTION,
    images: [
      {
        url: "/images/og-banner.jpg",
        width: 1200,
        height: 630,
        alt: "FUTEX Energy — Future-Ready Power Solutions",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "FUTEX Energy — Future-Ready Power Solutions",
    description: OG_DESCRIPTION,
    images: ["/images/og-banner.jpg"],
  },
  title: {
    default: "FUTEX Energy Solution — Future-Ready Power Solutions",
    template: "%s · FUTEX Energy Solution",
  },
  description:
    "DOE-Accredited Certified EV Charger Installer. Residential, commercial and fleet EV charging, smart systems, solar integration and energy monitoring across the Philippines.",
  manifest: "/manifest.webmanifest",
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "FUTEX",
  },
  icons: {
    icon: "/icons/icon-192.png",
    apple: "/icons/apple-touch-icon.png",
  },
};

export const viewport: Viewport = {
  themeColor: "#0a4da2",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${inter.variable} font-sans antialiased`}>
        {children}
        <Toaster />
      </body>
    </html>
  );
}
