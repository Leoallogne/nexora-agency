import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ParticleBackground } from "@/components/ui/ParticleBackground";
import { ScrollProgress } from "@/components/ui/ScrollProgress";
import { ScrollToTop } from "@/components/ui/ScrollToTop";

const inter = Inter({
  subsets: ["latin"],
  variable: '--font-inter',
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: '--font-outfit',
});

export const metadata: Metadata = {
  title: "Nexora Digital - Building High-Performance Digital Experiences",
  description: "Nexora Digital helps startups and modern businesses build fast, scalable, and conversion-driven websites using world-class technology.",
  keywords: ["web development", "SaaS", "startup", "digital agency", "Next.js", "web design"],
  authors: [{ name: "Nexora Digital" }],
  openGraph: {
    title: "Nexora Digital - Building High-Performance Digital Experiences",
    description: "Nexora Digital helps startups and modern businesses build fast, scalable, and conversion-driven websites using world-class technology.",
    type: "website",
    locale: "en_US",
    siteName: "Nexora Digital",
  },
  twitter: {
    card: "summary_large_image",
    title: "Nexora Digital - Building High-Performance Digital Experiences",
    description: "Nexora Digital helps startups and modern businesses build fast, scalable, and conversion-driven websites using world-class technology.",
  },
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.variable} ${outfit.variable} antialiased`}>
        <ParticleBackground />
        <ScrollProgress />
        <Navbar />
        <main className="min-h-screen relative z-10">
          {children}
        </main>
        <Footer />
        <ScrollToTop />
      </body>
    </html>
  );
}
