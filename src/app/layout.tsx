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
  title: "Data Visualization Tool",
  description: "Modern Next.js Data Visualization Tool. Built with TypeScript, Tailwind CSS, and shadcn/ui.",
  keywords: ["Z.ai", "Next.js", "TypeScript", "Tailwind CSS", "shadcn/ui", "AI development", "React"],
  authors: [{ name: "Raven" }],
  icons: {
    icon: "/Raven-Silhouette.svg",
  },
  openGraph: {
    title: "Data Visualization Tool",
    description: "CSV-JSON Data Visualization Tool with Modern React Stack",
    url: "https://chat.z.ai",
    siteName: "Raven",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Data Visualization Tool",
    description: "CSV-JSON Data Visualization Tool with Modern React Stack",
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
