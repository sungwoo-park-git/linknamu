import type { Metadata } from "next";
import "./globals.css";
import { profile } from "@/lib/profile";

// 배포 도메인: NEXT_PUBLIC_SITE_URL > Vercel이 주는 VERCEL_URL > 로컬 개발 주소 순서로 정합니다.
const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : "http://localhost:3000");

const description = `${profile.name}의 링크 모음. ${profile.bio}`;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "링크나무",
  description,
  openGraph: {
    title: `${profile.name} | 링크나무`,
    description,
    siteName: "링크나무",
    type: "profile",
    locale: "ko_KR",
    images: [
      {
        url: "/profile.png",
        width: 413,
        height: 531,
        alt: `${profile.name} 프로필 사진`,
      },
    ],
  },
  twitter: {
    card: "summary",
    title: `${profile.name} | 링크나무`,
    description,
    images: ["/profile.png"],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ko" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
