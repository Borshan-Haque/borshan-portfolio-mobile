import type { Metadata, Viewport } from "next";
import {
  Playfair_Display,
  IBM_Plex_Mono,
  Inter,
  Alex_Brush,
} from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-serif-editorial",
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-mono-dossier",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-sans-body",
  display: "swap",
});

const alexBrush = Alex_Brush({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-signature",
  display: "swap",
});

export const metadata: Metadata = {
  title: "CASE FILE #001 — Borshan Haque | AI Engineer × Product Thinker",
  description:
    "Confidential investigation dossier and mobile-first portfolio of Borshan Haque — building at the intersection of technology, product, and business.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#100D0A",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${ibmPlexMono.variable} ${inter.variable} ${alexBrush.variable} antialiased`}
    >
      <body className="min-h-[100svh] bg-[#100D0A] text-[#E9DCC2] selection:bg-[#B51D23]/40 selection:text-[#E9DCC2]">
        {children}
      </body>
    </html>
  );
}
