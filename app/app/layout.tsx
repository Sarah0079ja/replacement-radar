import type { Metadata } from "next";
import { IBM_Plex_Sans, IBM_Plex_Mono, Instrument_Sans } from "next/font/google";
import "./globals.css";

const ibmPlexSans = IBM_Plex_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const ibmPlexMono = IBM_Plex_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400"],
});

const instrumentSans = Instrument_Sans({
  variable: "--font-marketing",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://responsehvac.com"),
  title: "ResponseHVAC: Texas",
  description: "Sales intelligence for ranking residential HVAC replacement prospects with transparent permit evidence",
  icons: {
    icon: "/icon.png",
    apple: "/apple-icon.png",
  },
  openGraph: {
    title: "ResponseHVAC: Reach customers first. Close more deals.",
    description: "HVAC prospecting opportunities for Texas contractors.",
    url: "https://responsehvac.com",
    siteName: "ResponseHVAC",
    type: "website",
    images: [{ url: "/resources/og-responsehvac-reach-customers-v1.png", width: 1200, height: 630, alt: "ResponseHVAC — Reach customers first. Close more deals. Property-based HVAC prospecting software." }],
  },
  twitter: { card: "summary_large_image", images: ["/resources/og-responsehvac-reach-customers-v1.png"] },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${ibmPlexSans.variable} ${ibmPlexMono.variable} ${instrumentSans.variable} h-full`}
    >
      <body className="h-full">{children}</body>
    </html>
  );
}
