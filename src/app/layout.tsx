import type { Metadata } from "next";
import localFont from "next/font/local";
import { Suspense } from "react";
import { Footer } from "@/components/layout/Footer";
import { HeaderShell } from "@/components/layout/Header";
import "./globals.css";

const satoshi = localFont({
  src: "../fonts/Satoshi-Variable.woff2",
  variable: "--font-satoshi",
  weight: "300 900",
  display: "swap",
});

export const metadata: Metadata = {
  title: "HoopClub | Basketball Academy",
  description:
    "HoopClub is a basketball academy helping young players build skills, confidence and teamwork through structured training.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${satoshi.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col">
        <Suspense fallback={null}>
          <HeaderShell />
        </Suspense>
        {children}
        <Footer />
      </body>
    </html>
  );
}
