import { Metadata } from "next";
import { createClient } from "@supabase/supabase-js";
import NoticeDetailClient from "./NoticeDetailClient";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

type Props = {
  params: Promise<{ id: string }>;
};

// 동적 메타데이터 생성
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const supabase = createClient(supabaseUrl, supabaseKey);

  const { data: notice } = await supabase
    .from("notices")
    .select("*")
    .eq("id", id)
    .single();

  if (!notice) {
    return {
      title: "공지사항을 찾을 수 없습니다",
      description: "요청하신 공지사항을 찾을 수 없습니다.",
    };
  }

  const description =
    notice.content?.substring(0, 150) + "..." ||
    "사물의 의회 2025 공지사항입니다.";

  return {
    title: notice.title,
    description,
    openGraph: {
      title: `${notice.title} | 사물의 의회 2025`,
      description,
      url: `https://samulparliament.com/notices/${id}`,
      type: "article",
      publishedTime: notice.date,
      authors: ["사물의 의회 조직위원회"],
      siteName: "사물의 의회",
      images: [
        {
          url: "/images/twitter-image.jpeg",
          width: 1200,
          height: 630,
          alt: notice.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: notice.title,
      description,
      images: ["/images/twitter-image.jpeg"],
    },
    alternates: {
      canonical: `https://samulparliament.com/notices/${id}`,
    },
  };
}

// JSON-LD 구조화 데이터 생성
async function getNoticeJsonLd(id: string) {
  const supabase = createClient(supabaseUrl, supabaseKey);
  const { data: notice } = await supabase
    .from("notices")
    .select("*")
    .eq("id", id)
    .single();

  if (!notice) return null;

  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: notice.title,
    description: notice.content?.substring(0, 150),
    datePublished: notice.date,
    dateModified: notice.date,
    author: {
      "@type": "Organization",
      name: "사물의 의회 조직위원회",
    },
    publisher: {
      "@type": "Organization",
      name: "사물의 의회",
      logo: {
        "@type": "ImageObject",
        url: "https://samulparliament.com/images/twitter-image.jpeg",
      },
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `https://samulparliament.com/notices/${id}`,
    },
  };
}

export default async function NoticeDetailPage({ params }: Props) {
  const { id } = await params;
  const jsonLd = await getNoticeJsonLd(id);

  return (
    <>
      {jsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      )}
      <NoticeDetailClient id={id} />
    </>
  );
}
