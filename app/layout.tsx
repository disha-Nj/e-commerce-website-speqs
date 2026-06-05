import type { Metadata } from "next";
import { Cormorant_Garamond, DM_Sans, Space_Mono } from "next/font/google";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { FloatingOrbs } from "@/components/layout/FloatingOrbs";
import { PageTransition } from "@/components/layout/PageTransition";
import { Toast } from "@/components/ui/Toast";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  variable: "--font-cormorant",
  display: "swap",
  style: ["normal", "italic"],
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap",
});

const spaceMono = Space_Mono({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-space-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "SPEQS — Premium Eyewear",
  description:
    "Discover premium eyewear crafted for those who see the world differently. Style, comfort, and clarity in every frame.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${cormorant.variable} ${dmSans.variable} ${spaceMono.variable} h-full`}
    >
      <body className="relative min-h-full flex flex-col font-[family-name:var(--font-dm-sans)] antialiased">
        <FloatingOrbs />
        <Navbar />
        <Toast />
        <main className="relative z-10 flex flex-1 flex-col pt-20">
          <PageTransition>{children}</PageTransition>
        </main>
        <Footer />
      </body>
    </html>
  );
}
