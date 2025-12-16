import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "프로젝트 소개",
  description:
    "사물의 의회 2025 프로젝트에 대한 자세한 정보를 확인해보세요. 브뤼노 라투르의 철학을 바탕으로 비인간 존재들의 권리와 발언권을 고민하는 새로운 기후 민주주의 실험입니다.",
  keywords: [
    "사물의 의회 소개",
    "프로젝트 소개",
    "기후 민주주의",
    "브뤼노 라투르",
    "비인간 존재",
    "환경 프로젝트",
  ],
  alternates: {
    canonical: "https://samulparliament.com/info",
  },
  openGraph: {
    title: "프로젝트 소개 | 사물의 의회 2025",
    description:
      "브뤼노 라투르의 철학을 바탕으로 비인간 존재들의 권리와 발언권을 고민하는 새로운 기후 민주주의 실험입니다.",
    url: "https://samulparliament.com/info",
    type: "website",
    images: [
      {
        url: "/images/twitter-image.jpeg",
        width: 1200,
        height: 630,
        alt: "사물의 의회 2025 프로젝트 소개",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "프로젝트 소개 | 사물의 의회 2025",
    description: "사물의 의회 2025 프로젝트에 대한 자세한 정보를 확인해보세요.",
    images: ["/images/twitter-image.jpeg"],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "AboutPage",
  name: "사물의 의회 2025 프로젝트 소개",
  description:
    "브뤼노 라투르의 철학을 바탕으로 비인간 존재들의 권리와 발언권을 고민하는 새로운 기후 민주주의 실험",
  url: "https://samulparliament.com/info",
  mainEntity: {
    "@type": "Organization",
    name: "사물의 의회",
  },
};

export default function InfoLayout({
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
