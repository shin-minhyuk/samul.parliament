import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "참가자 모집",
  description:
    "사물의 의회 2025에 참여할 참가자를 모집합니다. 비인간 존재의 대변인이 되어 새로운 기후 민주주의를 함께 만들어갈 분들의 지원을 기다립니다.",
  keywords: [
    "사물의 의회 참가",
    "참가자 모집",
    "환경 활동",
    "기후 민주주의 참여",
    "대변인 모집",
  ],
  alternates: {
    canonical: "https://samulparliament.com/recruitment",
  },
  openGraph: {
    title: "참가자 모집 | 사물의 의회 2025",
    description:
      "사물의 의회 2025에 참여할 참가자를 모집합니다. 새로운 기후 민주주의를 함께 만들어갈 분들의 지원을 기다립니다.",
    url: "https://samulparliament.com/recruitment",
    type: "website",
    images: [
      {
        url: "/images/twitter-image.jpeg",
        width: 1200,
        height: 630,
        alt: "사물의 의회 2025 참가자 모집",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "참가자 모집 | 사물의 의회 2025",
    description: "사물의 의회 2025에 참여할 참가자를 모집합니다.",
    images: ["/images/twitter-image.jpeg"],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  name: "사물의 의회 2025 참가자 모집",
  description: "사물의 의회 2025에 참여할 참가자를 모집합니다",
  url: "https://samulparliament.com/recruitment",
  mainEntity: {
    "@type": "Event",
    name: "사물의 의회 2025",
    eventStatus: "https://schema.org/EventScheduled",
    organizer: {
      "@type": "Organization",
      name: "사물의 의회 조직위원회",
    },
  },
};

export default function RecruitmentLayout({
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
