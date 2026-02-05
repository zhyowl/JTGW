import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "天高投资（控股）集团 - 专业投资控股集团",
  description: "四川天高投资（控股）公司前身为四川高阳发展总公司（1993年成立），于2010年完成改制并逐步发展成为涉足多元产业的现代企业。公司位于四川成都，在香港、北京、上海、湖南等多地设有分支机构。",
  keywords: ["天高投资", "投资控股", "四川天高", "企业投资", "酒类产品", "集团"],
  authors: [{ name: "天高投资（控股）集团" }],
  icons: {
    icon: "/logo.svg",
  },
  openGraph: {
    title: "天高投资（控股）集团",
    description: "涉足多元产业的现代企业，专业投资控股集团",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "天高投资（控股）集团",
    description: "涉足多元产业的现代企业，专业投资控股集团",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
