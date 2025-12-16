import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "공지사항",
  description:
    "사물의 의회 2025의 최신 공지사항과 소식을 확인하세요. 참가자 모집, 일정 안내, 행사 변경 등 중요한 정보를 놓치지 마세요.",
  keywords: [
    "사물의 의회 공지사항",
    "최신 소식",
    "행사 안내",
    "참가자 모집 공지",
    "일정 안내",
  ],
  alternates: {
    canonical: "https://samulparliament.com/notices",
  },
  openGraph: {
    title: "공지사항 | 사물의 의회 2025",
    description:
      "사물의 의회 2025의 최신 공지사항과 소식을 확인하세요. 참가자 모집, 일정 안내 등 중요한 정보를 놓치지 마세요.",
    url: "https://samulparliament.com/notices",
    type: "website",
    images: [
      {
        url: "/images/twitter-image.jpeg",
        width: 1200,
        height: 630,
        alt: "사물의 의회 2025 공지사항",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "공지사항 | 사물의 의회 2025",
    description: "사물의 의회 2025의 최신 공지사항과 소식을 확인하세요.",
    images: ["/images/twitter-image.jpeg"],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  name: "사물의 의회 2025 공지사항",
  description: "사물의 의회 2025의 최신 공지사항과 소식",
  url: "https://samulparliament.com/notices",
  isPartOf: {
    "@type": "WebSite",
    name: "사물의 의회",
    url: "https://samulparliament.com",
  },
};

export default function NoticesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      {children}
    </>
  );
}
