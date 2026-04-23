import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { SerwistProvider } from "./serwist";
import { BottomNav } from "@/components/layout/BottomNav";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  applicationName: "盲盒交易助手",
  title: {
    default: "盲盒交易助手",
    template: "%s · 盲盒交易助手",
  },
  description: "盲盒二級市場圖鑑與行情追蹤，支援離線瀏覽的 PWA。",
  manifest: "/manifest.webmanifest",
  themeColor: "#FF4D94",
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "盲盒助手",
  },
  icons: {
    icon: [{ url: "/pwa/icon.svg" }],
    apple: [{ url: "/pwa/icon.svg" }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      suppressHydrationWarning
      lang="zh-Hant"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground">
        <SerwistProvider swUrl="/sw.js" disable={process.env.NODE_ENV !== "production"} />
        <div className="mx-auto flex w-full max-w-3xl flex-1 flex-col">
          <main className="flex-1 px-4 pb-24 pt-4">{children}</main>
        </div>
        <BottomNav />
      </body>
    </html>
  );
}
