import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "일정",
  description:
    "사물의 의회 2025의 전체 일정을 확인하세요. 워크숍, 세미나, 본회의 등 모든 행사 일정을 한눈에 볼 수 있습니다.",
  keywords: [
    "사물의 의회 일정",
    "행사 일정",
    "워크숍",
    "세미나",
    "환경 행사",
    "2025 일정",
  ],
  alternates: {
    canonical: "https://samulparliament.com/schedule",
  },
  openGraph: {
    title: "일정 | 사물의 의회 2025",
    description:
      "사물의 의회 2025의 전체 일정을 확인하세요. 워크숍, 세미나, 본회의 등 모든 행사 일정을 한눈에 볼 수 있습니다.",
    url: "https://samulparliament.com/schedule",
    type: "website",
    images: [
      {
        url: "/images/twitter-image.jpeg",
        width: 1200,
        height: 630,
        alt: "사물의 의회 2025 일정",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "일정 | 사물의 의회 2025",
    description: "사물의 의회 2025의 전체 일정을 확인하세요.",
    images: ["/images/twitter-image.jpeg"],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Schedule",
  name: "사물의 의회 2025 일정",
  description: "사물의 의회 2025의 전체 행사 일정",
  url: "https://samulparliament.com/schedule",
};

export default function ScheduleLayout({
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
