import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { Toaster } from "sonner";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "VidForge | Universal Video Downloader & Media Toolkit",
  description: "Premium SaaS tool to download videos, extract audio, and manage media from YouTube, Instagram, Facebook, Twitter, and more.",
  keywords: "video downloader, youtube downloader, media toolkit, extract audio, convert video, saas",
  openGraph: {
    title: "VidForge | Universal Video Downloader",
    description: "Download videos in high quality, extract audio, and manage media easily.",
    type: "website",
  },
  manifest: "/manifest.json",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased min-h-screen flex flex-col`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange={false}
          themes={['light', 'dark', 'theme-blue-ocean', 'theme-warm-yellow']}
        >
          {children}
          <Toaster position="bottom-right" />
        </ThemeProvider>
      </body>
    </html>
  );
}
