import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "조직위원회",
  description:
    "사물의 의회 2025를 기획하고 운영하는 조직위원회를 소개합니다. 기후몸연구소, 녹색서울시민위원회 환경교육분과 등 다양한 분야의 전문가들이 함께 만들어가는 프로젝트입니다.",
  keywords: [
    "사물의 의회 조직위원회",
    "기후몸연구소",
    "녹색서울시민위원회",
    "환경교육분과",
    "조직위원",
  ],
  alternates: {
    canonical: "https://samulparliament.com/organization",
  },
  openGraph: {
    title: "조직위원회 | 사물의 의회 2025",
    description:
      "사물의 의회 2025를 기획하고 운영하는 조직위원회를 소개합니다.",
    url: "https://samulparliament.com/organization",
    type: "website",
    images: [
      {
        url: "/images/twitter-image.jpeg",
        width: 1200,
        height: 630,
        alt: "사물의 의회 2025 조직위원회",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "조직위원회 | 사물의 의회 2025",
    description:
      "사물의 의회 2025를 기획하고 운영하는 조직위원회를 소개합니다.",
    images: ["/images/twitter-image.jpeg"],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "사물의 의회 조직위원회",
  description: "사물의 의회 2025를 기획하고 운영하는 조직위원회",
  url: "https://samulparliament.com/organization",
  member: [
    {
      "@type": "Organization",
      name: "기후몸연구소",
    },
    {
      "@type": "Organization",
      name: "녹색서울시민위원회 환경교육분과",
    },
  ],
};

export default function OrganizationLayout({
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
