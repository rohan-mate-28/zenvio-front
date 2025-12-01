import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// SEO Metadata
export const metadata: Metadata = {
  title: "ZenVio | Web Pack",
  description:
    "ZenVio Web Pack provides modern, high-quality web solutions including Web Development, Service Pages, Portfolio Sites, and Business Websites.",
  keywords: [
    "web development",
    "business website",
    "freelance developer",
    "modern website",
    "ZenVio Web Pack",
  ],
  metadataBase: new URL("https://yourdomain.com"), 
  openGraph: {
    title: "ZenVio | Web Pack",
    description:
      "Build modern, responsive, SEO-optimized websites for your business.",
    url: "https://yourdomain.com",
    siteName: "ZenVio Web Pack",
    images: [
      {
        url: "/preview.png",
        width: 1200,
        height: 630,
        alt: "ZenVio Web Pack Preview",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "ZenVio | Web Pack",
    description:
      "Professional web development & business solutions.",
    images: ["/preview.png"],
  },
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
