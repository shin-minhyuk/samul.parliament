import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "아카이브",
  description:
    "사물의 의회 활동 기록을 사진, 영상, 문서로 확인하세요. 워크숍, 세미나, 본회의 등 과거 행사와 활동의 소중한 순간들을 보관하고 있습니다.",
  keywords: [
    "사물의 의회 아카이브",
    "활동 기록",
    "행사 사진",
    "행사 영상",
    "환경 활동 기록",
  ],
  alternates: {
    canonical: "https://samulparliament.com/archive",
  },
  openGraph: {
    title: "아카이브 | 사물의 의회 2025",
    description:
      "사물의 의회 활동 기록을 사진, 영상, 문서로 확인하세요. 과거 행사와 활동의 소중한 순간들을 보관하고 있습니다.",
    url: "https://samulparliament.com/archive",
    type: "website",
    images: [
      {
        url: "/images/twitter-image.jpeg",
        width: 1200,
        height: 630,
        alt: "사물의 의회 2025 아카이브",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "아카이브 | 사물의 의회 2025",
    description: "사물의 의회 활동 기록을 사진, 영상으로 확인하세요.",
    images: ["/images/twitter-image.jpeg"],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  name: "사물의 의회 2025 아카이브",
  description: "사물의 의회 활동 기록을 사진, 영상, 문서로 확인하세요",
  url: "https://samulparliament.com/archive",
  isPartOf: {
    "@type": "WebSite",
    name: "사물의 의회",
    url: "https://samulparliament.com",
  },
};

export default function ArchiveLayout({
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
