import type { Metadata } from "next";
import { Noto_Serif_KR } from "next/font/google";
import "./globals.css";
import { Footer, Header } from "@/components/layout/Header";
import { MainWithBackground } from "@/components/layout/MainWithBackground";

const notoSerif = Noto_Serif_KR({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  variable: "--font-serif",
});

export const metadata: Metadata = {
  title: "명운 AI — 사주 계산과 AI 해석",
  description:
    "정확하게 계산된 명식 데이터를 바탕으로 AI가 이해하기 쉽게 해석하는 사주 상담 서비스",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko" className={`${notoSerif.variable} h-full`}>
      <head>
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard/dist/web/static/pretendard.min.css"
        />
      </head>
      <body className="flex min-h-full flex-col antialiased">
        <Header />
        <main className="flex-1">
          <MainWithBackground>{children}</MainWithBackground>
        </main>
        <Footer />
      </body>
    </html>
  );
}
