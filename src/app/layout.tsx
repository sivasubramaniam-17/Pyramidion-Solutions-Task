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
  title: "TeamCart – Share the Cart, Split the Cost",
  description:
    "TeamCart is revolutionizing group buying by giving access to wholesale prices, eliminating MOQ barriers, and enabling sellers to achieve bulk sales effortlessly.",
  keywords: ["TeamCart", "Group Buying", "Wholesale Prices", "Bulk Sales"],
  authors: [{ name: "TeamCart", url: "https://teamcart.in" }],
  openGraph: {
    title: "TeamCart – Share the Cart, Split the Cost",
    description:
      "TeamCart enables buyers to access wholesale prices and sellers to sell in bulk effortlessly.",
    type: "website",
    url: "https://teamcart.in",
    siteName: "TeamCart",
    images: [
      {
        url: "https://teamcart.in/logo.png",
        width: 1200,
        height: 630,
        alt: "TeamCart – Group Buying Platform",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "TeamCart – Share the Cart, Split the Cost",
    description:
      "TeamCart is the platform for smarter group buying with wholesale prices.",
    images: ["https://teamcart.in/logo.png"],
    creator: "@TeamCartOfficial",
  },
   icons: {
    icon: "/logo.png", 
  },
};

interface RootLayoutProps {
  children: React.ReactNode;
}

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
