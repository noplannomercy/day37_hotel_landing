import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";
import Navigation from "@/components/layout/Navigation";
import Footer from "@/components/layout/Footer";

const playfairDisplay = Playfair_Display({
  variable: "--font-display",
  subsets: ["latin"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-body",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "The Linden | Boutique Hotel in Charleston, SC",
  description:
    "Experience Southern hospitality at The Linden, a 24-room luxury boutique hotel in a restored 1890s mansion in Charleston, South Carolina.",
  keywords: [
    "boutique hotel",
    "Charleston hotel",
    "luxury hotel",
    "South Carolina",
    "historic hotel",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${playfairDisplay.variable} ${inter.variable} font-body antialiased`}
      >
        <Navigation />
        <main role="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
