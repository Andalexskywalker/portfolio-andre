import type { Metadata } from "next";
import { IBM_Plex_Mono, IBM_Plex_Sans, Instrument_Serif } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

const serif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-instrument-serif",
});

const sans = IBM_Plex_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-plex-sans",
});

const mono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-plex-mono",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.andre-ramos.dev"),
  title: "André Ramos | Junior Software Engineer",
  description: "Junior software engineer: Python, Java, Azure, Docker and Linux.",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://www.andre-ramos.dev/",
    title: "André Ramos | Junior Software Engineer",
    description: "Python, Java, Azure, Docker and Linux projects.",
    siteName: "André Ramos",
  },
  twitter: {
    card: "summary_large_image",
    title: "André Ramos | Junior Software Engineer",
    description: "Python, Java, Azure, Docker and Linux projects.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={cn(
          serif.variable,
          sans.variable,
          mono.variable,
          "flex min-h-screen flex-col antialiased"
        )}
      >
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
