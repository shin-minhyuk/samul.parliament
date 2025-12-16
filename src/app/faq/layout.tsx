import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "자주 묻는 질문",
  description:
    "사물의 의회 2025에 대해 자주 묻는 질문과 답변을 확인하세요. 참가 방법, 일정, 활동 내용, 대변인 역할 등에 대한 궁금증을 해결해드립니다.",
  keywords: [
    "사물의 의회 FAQ",
    "자주 묻는 질문",
    "참가 방법",
    "활동 내용",
    "대변인 역할",
  ],
  alternates: {
    canonical: "https://samulparliament.com/faq",
  },
  openGraph: {
    title: "자주 묻는 질문 | 사물의 의회 2025",
    description:
      "사물의 의회 2025에 대해 자주 묻는 질문과 답변을 확인하세요. 참가 방법, 일정, 활동 내용 등에 대한 궁금증을 해결해드립니다.",
    url: "https://samulparliament.com/faq",
    type: "website",
    images: [
      {
        url: "/images/twitter-image.jpeg",
        width: 1200,
        height: 630,
        alt: "사물의 의회 2025 자주 묻는 질문",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "자주 묻는 질문 | 사물의 의회 2025",
    description: "사물의 의회 2025에 대해 자주 묻는 질문과 답변을 확인하세요.",
    images: ["/images/twitter-image.jpeg"],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  name: "사물의 의회 2025 자주 묻는 질문",
  description: "사물의 의회 2025에 대해 자주 묻는 질문과 답변",
  url: "https://samulparliament.com/faq",
  mainEntity: [],
};

export default function FaqLayout({ children }: { children: React.ReactNode }) {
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
