import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "서태지우유 | 한 잔의 우유, 온 가족의 쉼표",
  description:
    "열 살의 설렘부터 일흔의 여유까지, 우유를 좋아하는 모두가 편안하게 쉬어가는 서태지우유 카페입니다.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body>{children}</body>
    </html>
  );
}
