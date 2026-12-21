import type { Metadata, Viewport } from "next";
import { IBM_Plex_Sans, IBM_Plex_Sans_Arabic, Noto_Kufi_Arabic } from "next/font/google";
import "./globals.css";
import Toast from "@/components/Toast";

const kufi = Noto_Kufi_Arabic({ subsets: ["arabic"], weight: ["400", "600", "700", "800"], variable: "--font-kufi" });
const plexAr = IBM_Plex_Sans_Arabic({ subsets: ["arabic"], weight: ["400", "500", "600", "700"], variable: "--font-plex-ar" });
const plex = IBM_Plex_Sans({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--font-plex" });

export const metadata: Metadata = {
  title: "رِواق · ديمو منصة تشغيل المولات",
  description: "Riwaq: Arabic-first operations platform for malls and mixed-use properties (clickable demo).",
};
export const viewport: Viewport = { themeColor: "#0F3B3C" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar" dir="rtl" className={`${kufi.variable} ${plexAr.variable} ${plex.variable}`}>
      <head>
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=block"
        />
      </head>
      <body className="font-body text-on-surface antialiased">
        {children}
        <Toast />
      </body>
    </html>
  );
}
