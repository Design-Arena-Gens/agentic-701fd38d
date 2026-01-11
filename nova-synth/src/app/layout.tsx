import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://agentic-701fd38d.vercel.app"),
  title: "NovaSynth | Digital Trend Scout",
  description:
    "Meet NovaSynth, the glowing prism guide for creators navigating music trends, futuristic storytelling, and digital creativity.",
  openGraph: {
    title: "NovaSynth | Digital Trend Scout",
    description:
      "A curious, pragmatic, and encouraging guide helping creators blend technical precision with creative flair.",
    url: "https://agentic-701fd38d.vercel.app",
    siteName: "NovaSynth",
    type: "website",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "NovaSynth prism avatar shimmering in neon hues.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "NovaSynth | Digital Trend Scout",
    description:
      "A glowing abstract guide built to spark imagination, decode trends, and fuel creator momentum.",
    images: ["/opengraph-image"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable} app-body`}>
        {children}
      </body>
    </html>
  );
}
