import { Metadata } from "next";
import { createClient } from "@supabase/supabase-js";
import ArchiveDetailClient from "./ArchiveDetailClient";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

type Props = {
  params: Promise<{ id: string }>;
};

// 동적 메타데이터 생성
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const supabase = createClient(supabaseUrl, supabaseKey);

  const { data: archive } = await supabase
    .from("archives")
    .select("*")
    .eq("id", id)
    .single();

  if (!archive) {
    return {
      title: "아카이브를 찾을 수 없습니다",
      description: "요청하신 아카이브 항목을 찾을 수 없습니다.",
    };
  }

  const description =
    archive.description?.substring(0, 150) + "..." ||
    "사물의 의회 2025 아카이브입니다.";

  const imageUrl =
    archive.type === "image"
      ? archive.url
      : archive.thumbnail_url || "/images/twitter-image.jpeg";

  return {
    title: archive.title,
    description,
    openGraph: {
      title: `${archive.title} | 사물의 의회 2025 아카이브`,
      description,
      url: `https://samulparliament.com/archive/${id}`,
      type: "article",
      publishedTime: archive.created_at,
      siteName: "사물의 의회",
      images: [
        {
          url: imageUrl,
          width: 1200,
          height: 630,
          alt: archive.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: archive.title,
      description,
      images: [imageUrl],
    },
    alternates: {
      canonical: `https://samulparliament.com/archive/${id}`,
    },
  };
}

// JSON-LD 구조화 데이터 생성
async function getArchiveJsonLd(id: string) {
  const supabase = createClient(supabaseUrl, supabaseKey);
  const { data: archive } = await supabase
    .from("archives")
    .select("*")
    .eq("id", id)
    .single();

  if (!archive) return null;

  const baseJsonLd = {
    "@context": "https://schema.org",
    headline: archive.title,
    description: archive.description?.substring(0, 150),
    datePublished: archive.created_at,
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
      "@id": `https://samulparliament.com/archive/${id}`,
    },
  };

  // 타입에 따라 다른 스키마 적용
  if (archive.type === "image") {
    return {
      ...baseJsonLd,
      "@type": "ImageObject",
      contentUrl: archive.url,
      thumbnailUrl: archive.thumbnail_url || archive.url,
    };
  } else if (archive.type === "video") {
    return {
      ...baseJsonLd,
      "@type": "VideoObject",
      contentUrl: archive.url,
      thumbnailUrl:
        archive.thumbnail_url ||
        "https://samulparliament.com/images/twitter-image.jpeg",
      uploadDate: archive.created_at,
    };
  } else {
    return {
      ...baseJsonLd,
      "@type": "Article",
    };
  }
}

export default async function ArchiveDetailPage({ params }: Props) {
  const { id } = await params;
  const jsonLd = await getArchiveJsonLd(id);

  return (
    <>
      {jsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      )}
      <ArchiveDetailClient id={id} />
    </>
  );
}
