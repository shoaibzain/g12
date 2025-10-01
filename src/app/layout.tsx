import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { LayoutProvider } from "@/components/layout/LayoutProvider";
import DynamicLayout from "@/components/layout/DynamicLayout";
import LayoutSelector from "@/components/layout/LayoutSelector";
import { SpeedInsights } from "@vercel/speed-insights/next"

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "G12 Project - Modern Website",
  description: "A modern Next.js website replacing WordPress",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <LayoutProvider>
          <DynamicLayout>
            {children}
          </DynamicLayout>
          <LayoutSelector />
        </LayoutProvider>
        <SpeedInsights />
      </body>
    </html>
  );
}
