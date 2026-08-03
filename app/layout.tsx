import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";

const geist = Geist({
  variable: "--font-geist",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "서태지커피 | 깊이 있는 커피, 우아한 순간",
  description:
    "세대와 취향을 넘어 오래 기억되는 한 잔. 고급스럽고 우아한 커피 경험을 전하는 서태지커피입니다.",
  icons: {
    icon: "/music-god-logo.png",
    shortcut: "/music-god-logo.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body className={geist.variable}>{children}</body>
    </html>
  );
}
