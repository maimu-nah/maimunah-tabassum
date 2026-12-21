import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Maimunah Tabassum| Full-Stack Developer",
  description: "Scroll-driven developer portfolio built with Next.js, TypeScript, GSAP, and Lenis.",
  icons: {
    icon: [{ url: "/browsericon.png", type: "image/png" }],
    shortcut: "/browsericon.png",
    apple: "/browsericon.png",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="font-sans antialiased bg-linen text-forest">
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}