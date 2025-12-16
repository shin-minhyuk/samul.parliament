import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "오시는 길",
  description:
    "사물의 의회 2025 행사 장소와 오시는 길을 안내합니다. 서울 지역 행사장 위치, 대중교통 이용 방법과 주변 정보를 확인하세요.",
  keywords: [
    "사물의 의회 장소",
    "오시는 길",
    "행사장 위치",
    "대중교통",
    "서울 환경 행사",
  ],
  alternates: {
    canonical: "https://samulparliament.com/location",
  },
  openGraph: {
    title: "오시는 길 | 사물의 의회 2025",
    description:
      "사물의 의회 2025 행사 장소와 오시는 길을 안내합니다. 대중교통 이용 방법과 주변 정보를 확인하세요.",
    url: "https://samulparliament.com/location",
    type: "website",
    images: [
      {
        url: "/images/twitter-image.jpeg",
        width: 1200,
        height: 630,
        alt: "사물의 의회 2025 오시는 길",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "오시는 길 | 사물의 의회 2025",
    description: "사물의 의회 2025 행사 장소와 오시는 길을 안내합니다.",
    images: ["/images/twitter-image.jpeg"],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Place",
  name: "사물의 의회 2025 행사장",
  description: "사물의 의회 2025 행사 장소",
  url: "https://samulparliament.com/location",
  address: {
    "@type": "PostalAddress",
    addressLocality: "서울",
    addressCountry: "KR",
  },
};

export default function LocationLayout({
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
