import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://pattern-b-gold.vercel.app"),
  title: "PatternB Board | パターンB掲示板（公開テスト v0）",
  description:
    "リットリンク風プロフィール × ジャンル別スレッド掲示板。投稿は自動削除（ゲスト1時間／会員8時間）。サイト制作パッケージ パターンB の公開テスト版です。",
  openGraph: {
    title: "PatternB Board | パターンB掲示板",
    description:
      "投稿は消える。だから、今の仕事だけが並ぶ。プロフィール × ジャンル別スレッド掲示板。",
    url: "/",
    siteName: "PatternB Board",
    locale: "ja_JP",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "PatternB Board | パターンB掲示板",
    description:
      "投稿は消える。だから、今の仕事だけが並ぶ。プロフィール × ジャンル別スレッド掲示板。",
  },
  verification: {
    google: "S7gWBIDrw6O5EHgCT5tJstGPzFjfU0XTL7s6Ku7bm6k",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ja">
      <body>
        {children}
        <Analytics />
        <script async src="https://jttfiwlnhxqfercswfvg.supabase.co/functions/v1/app-analytics/beacon.js" data-app="promo-board"></script>
      </body>
    </html>
  );
}
