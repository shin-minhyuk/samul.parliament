import { MetadataRoute } from "next";
import { createClient } from "@supabase/supabase-js";

// 서버 사이드에서 사용할 Supabase 클라이언트
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = "https://samulparliament.com";
  const now = new Date();

  // 정적 페이지들
  const staticPages: MetadataRoute.Sitemap = [
    {
      url: baseUrl,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 1.0,
    },
    {
      url: `${baseUrl}/info`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/schedule`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/organization`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/recruitment`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/archive`,
      lastModified: now,
      changeFrequency: "daily",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/location`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: `${baseUrl}/notices`,
      lastModified: now,
      changeFrequency: "daily",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/faq`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.7,
    },
  ];

  // 동적 페이지들 (공지사항, 아카이브)
  let dynamicPages: MetadataRoute.Sitemap = [];

  try {
    const supabase = createClient(supabaseUrl, supabaseKey);

    // 공지사항 목록 가져오기
    const { data: notices } = await supabase
      .from("notices")
      .select("id, date")
      .order("date", { ascending: false });

    if (notices) {
      const noticePages = notices.map((notice) => ({
        url: `${baseUrl}/notices/${notice.id}`,
        lastModified: notice.date ? new Date(notice.date) : now,
        changeFrequency: "monthly" as const,
        priority: 0.6,
      }));
      dynamicPages = [...dynamicPages, ...noticePages];
    }

    // 아카이브 목록 가져오기
    const { data: archives } = await supabase
      .from("archives")
      .select("id, created_at")
      .order("created_at", { ascending: false });

    if (archives) {
      const archivePages = archives.map((archive) => ({
        url: `${baseUrl}/archive/${archive.id}`,
        lastModified: archive.created_at ? new Date(archive.created_at) : now,
        changeFrequency: "monthly" as const,
        priority: 0.6,
      }));
      dynamicPages = [...dynamicPages, ...archivePages];
    }
  } catch (error) {
    console.error("Error fetching dynamic pages for sitemap:", error);
  }

  return [...staticPages, ...dynamicPages];
}
