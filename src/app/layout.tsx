import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Landing Builder | POSTCABINETS",
  description: "Build pages from blocks and manage CMS collections. ブロックを並べてページを作り、CMSも管理できるアプリです。",
  openGraph: {
    title: "Landing Builder",
    description: "Build pages from blocks and manage CMS collections. ブロックを並べてページを作り、CMSも管理できるアプリです。",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja" className={`${inter.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col font-sans">{children}</body>
    </html>
  );
}
